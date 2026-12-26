'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendGAEvent } from '@next/third-parties/google';
import {
    Users, Briefcase, Clock, MapPin, CheckCircle2,
    Plane, Plus, Minus, Info, PlaneTakeoff, PlaneLanding, ShieldCheck
} from 'lucide-react';
import { PRICING_CONSTANTS, getDistanceMultiplier } from '@/data/cities';
import { CITIES } from '@/lib/cities';
import { dictionary, Locale } from '@/lib/dictionary';
import AddressAutocomplete from './AddressAutocomplete';
import WhatsAppIcon, { buildWhatsAppUrl } from './WhatsAppIcon';

export interface PriceCalculatorProps {
    lang?: Locale;
    citySlug?: string; // e.g. "netanya" or "taxi-netanya"
    defaultPassengers?: number;
    defaultLuggage?: number;
    defaultBabySeat?: boolean;
}

export default function PriceCalculator({
    lang = 'he',
    citySlug,
    defaultPassengers = 1,
    defaultLuggage = 1,
    defaultBabySeat = false
}: PriceCalculatorProps) {
    const t = dictionary[lang].calculator;
    const isRTL = lang === 'he';

    // Normalize slug (strip any "taxi-" prefix)
    const cleanCityKey = citySlug ? citySlug.replace(/^taxi-/, '').toLowerCase() : undefined;
    const rawCityEntry = cleanCityKey ? CITIES[cleanCityKey] : undefined;
    const cityEntry = rawCityEntry ? (lang === 'he' ? rawCityEntry.he : rawCityEntry.en) : undefined;

    // Direction: Departure (to TLV) vs Arrival (from TLV)
    const [direction, setDirection] = useState<'to_airport' | 'from_airport'>('to_airport');

    // Place verification state (OPTIONAL — never locks WhatsApp booking!)
    const [hasVerifiedPlace, setHasVerifiedPlace] = useState(false);

    // Location & Route
    const [originName, setOriginName] = useState(cityEntry ? cityEntry.name : '');
    const [cityName, setCityName] = useState(cityEntry ? cityEntry.name : '');
    const [verifiedDistanceKm, setVerifiedDistanceKm] = useState<number>(0);

    // Trip Configuration
    const [passengers, setPassengers] = useState(defaultPassengers);
    const [luggage, setLuggage] = useState(defaultLuggage);
    const [flightTime, setFlightTime] = useState('');
    const [flightNumber, setFlightNumber] = useState('');
    const [useRoute6, setUseRoute6] = useState(false);
    const [babySeat, setBabySeat] = useState(defaultBabySeat);
    const [includeReturn, setIncludeReturn] = useState(false);
    const [returnTime, setReturnTime] = useState('');

    // Calculated Outputs
    const [price, setPrice] = useState(0);
    const [breakdown, setBreakdown] = useState<any>(null);
    const [recommendedPickupTime, setRecommendedPickupTime] = useState('');
    const [tripDuration, setTripDuration] = useState(0);

    // GA4 Deduplication Refs
    const hasLoggedEstimateRef = useRef(false);
    const hasStartedInputRef = useRef(false);

    // Initialize default flight time to tomorrow 10:00 AM
    useEffect(() => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(10, 0, 0, 0);

        const tzOffset = tomorrow.getTimezoneOffset() * 60000;
        const localISOTime = new Date(tomorrow.getTime() - tzOffset).toISOString().slice(0, 16);
        setFlightTime(localISOTime);
    }, []);

    // Smart city fallback matcher when user types a city name without clicking Google dropdown
    const matchedCityFallback = useMemo(() => {
        const trimmed = originName.trim().toLowerCase();
        if (hasVerifiedPlace || trimmed.length < 2) return null;

        // First check exact match, then substring match (preferring longer names to avoid partial collisions)
        const entries = Object.entries(CITIES);
        for (const [key, entry] of entries) {
            const heName = entry.he.name.toLowerCase();
            const enName = entry.en.name.toLowerCase();
            if (trimmed === heName || trimmed === enName) {
                return { key, data: lang === 'he' ? entry.he : entry.en };
            }
        }
        let bestMatch: { key: string; data: typeof CITIES[string]['he']; len: number } | null = null;
        for (const [key, entry] of entries) {
            const heName = entry.he.name.toLowerCase();
            const enName = entry.en.name.toLowerCase();
            if (trimmed.includes(heName) && heName.length > (bestMatch?.len || 0)) {
                bestMatch = { key, data: lang === 'he' ? entry.he : entry.en, len: heName.length };
            } else if (trimmed.includes(enName) && enName.length > (bestMatch?.len || 0)) {
                bestMatch = { key, data: lang === 'he' ? entry.he : entry.en, len: enName.length };
            }
        }
        return bestMatch ? { key: bestMatch.key, data: bestMatch.data } : null;
    }, [originName, hasVerifiedPlace, lang]);

    // Derived effective distance & city (never locks user out)
    const effectiveDistanceKm = hasVerifiedPlace
        ? verifiedDistanceKm
        : matchedCityFallback?.data.distance || cityEntry?.distance || 0;

    const effectiveCityKey = cleanCityKey || matchedCityFallback?.key || cityName || 'general';
    const effectiveCityName = hasVerifiedPlace
        ? cityName
        : matchedCityFallback?.data.name || cityEntry?.name || cityName;

    const calculatorState = hasVerifiedPlace
        ? 'exact_route'
        : effectiveDistanceKm > 0
            ? 'city_estimate'
            : 'empty';

    // Send city_estimate_view once on mount if on city landing
    useEffect(() => {
        if (cityEntry && !hasLoggedEstimateRef.current) {
            hasLoggedEstimateRef.current = true;
            sendGAEvent({
                event: 'city_estimate_view',
                source_city: cleanCityKey || cityEntry.name,
                page_type: 'city_landing',
                calculator_state: 'city_estimate',
                page_language: lang
            });
        }
    }, [cityEntry, cleanCityKey, lang]);

    // Update Route 6 default when distance changes
    useEffect(() => {
        if (effectiveDistanceKm > 80) setUseRoute6(true);
        else if (effectiveDistanceKm > 0 && effectiveDistanceKm < 35) setUseRoute6(false);
    }, [effectiveDistanceKm]);

    // Handle Place Selection from AddressAutocomplete
    const handlePlaceSelected = (data: {
        address: string;
        cityName: string;
        distanceKm: number;
        region: string;
    }) => {
        setOriginName(data.address);
        setCityName(data.cityName || cityName);
        setVerifiedDistanceKm(data.distanceKm);
        setHasVerifiedPlace(true);

        sendGAEvent({
            event: 'address_selected',
            source_city: cleanCityKey || data.cityName || 'general',
            page_type: cleanCityKey ? 'city_landing' : 'home',
            calculator_state: 'exact_route',
            page_language: lang
        });
    };

    // Handle Manual Text Editing - gracefully fall back to city estimate if matched
    const handleResetVerification = () => {
        setHasVerifiedPlace(false);
        setVerifiedDistanceKm(0);
    };

    // Pricing Calculation Engine
    useEffect(() => {
        if (effectiveDistanceKm <= 0) {
            setPrice(0);
            setBreakdown(null);
            setRecommendedPickupTime('');
            setTripDuration(0);
            return;
        }

        let kmRate = PRICING_CONSTANTS.KILOMETER_RATE_TARIFF_1;
        let activeTariff = 'A';

        const minPerKm = useRoute6 ? 0.75 : 0.9;
        const buffer = useRoute6 ? 10 : 15;
        const tripDurationMin = effectiveDistanceKm * minPerKm + buffer;
        setTripDuration(Math.round(tripDurationMin));

        if (flightTime) {
            const flightDate = new Date(flightTime);

            // Departure: pickup = flight - 3h - trip duration
            // Arrival: pickup = landing + 45 min (customs/baggage)
            const pickupDate = direction === 'to_airport'
                ? new Date(flightDate.getTime() - (180 + tripDurationMin) * 60 * 1000)
                : new Date(flightDate.getTime() + 45 * 60 * 1000);

            if (direction === 'to_airport') {
                const formattedPickup = pickupDate.toLocaleString(lang === 'he' ? 'he-IL' : 'en-GB', {
                    day: '2-digit',
                    month: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                setRecommendedPickupTime(formattedPickup);
            } else {
                setRecommendedPickupTime('');
            }

            const tripArrivalDate = new Date(pickupDate.getTime() + tripDurationMin * 60 * 1000);

            const getTariffAtTime = (date: Date) => {
                const hour = date.getHours();
                const day = date.getDay();
                const isNight = hour >= 21 || hour < 6;
                const isWeekendEarly = (day === 5 && hour >= 16) || (day === 6 && hour >= 6 && hour < 21);
                const isShabbatPeak =
                    (day === 5 && hour >= 21) ||
                    (day === 6 && hour < 6) ||
                    (day === 6 && hour >= 21) ||
                    (day === 0 && hour < 6);

                if (isShabbatPeak) return { rate: PRICING_CONSTANTS.KILOMETER_RATE_TARIFF_3, label: 'C' };
                if (isNight || isWeekendEarly) return { rate: PRICING_CONSTANTS.KILOMETER_RATE_TARIFF_2, label: 'B' };
                return { rate: PRICING_CONSTANTS.KILOMETER_RATE_TARIFF_1, label: 'A' };
            };

            const startTariff = getTariffAtTime(pickupDate);
            const endTariff = getTariffAtTime(tripArrivalDate);

            if (startTariff.label === endTariff.label) {
                kmRate = startTariff.rate;
                activeTariff = startTariff.label;
            } else {
                kmRate = (startTariff.rate + endTariff.rate) / 2;
                activeTariff = `${startTariff.label}→${endTariff.label}`;
            }
        }

        const vehicleConfig =
            PRICING_CONSTANTS.VEHICLE_TYPES.find(
                v => passengers <= v.maxPassengers && luggage <= v.maxLuggage
            ) || PRICING_CONSTANTS.VEHICLE_TYPES[PRICING_CONSTANTS.VEHICLE_TYPES.length - 1];

        const vehicleMultiplier = vehicleConfig.multiplier;
        const regionMultiplier = getDistanceMultiplier(effectiveDistanceKm);

        const distancePrice = effectiveDistanceKm * kmRate * vehicleMultiplier * regionMultiplier;
        const startPrice = PRICING_CONSTANTS.START_PRICE * vehicleMultiplier * regionMultiplier;
        const airportFee = PRICING_CONSTANTS.AIRPORT_FEE;

        let route6Price = 0;
        if (useRoute6) {
            if (effectiveDistanceKm < 35) route6Price = 20;
            else if (effectiveDistanceKm < 80) route6Price = 40;
            else route6Price = 50;
        }

        const route6Fee = route6Price;
        const babySeatFee = babySeat ? PRICING_CONSTANTS.BABY_SEAT_PRICE : 0;

        let total = startPrice + distancePrice + airportFee + route6Fee + babySeatFee;
        total = Math.ceil(total / 10) * 10;

        if (Number.isFinite(total) && total > 0) {
            setPrice(total);
            setBreakdown({
                start: startPrice,
                distance: distancePrice,
                airport: airportFee,
                vehicleName: lang === 'he' ? vehicleConfig.nameHe : vehicleConfig.nameEn,
                vehicleMultiplier,
                route6: route6Fee,
                babySeat: babySeatFee,
                tariff: activeTariff
            });
        }
    }, [effectiveDistanceKm, passengers, luggage, flightTime, useRoute6, babySeat, direction, lang]);

    // Build WhatsApp URL reactively so the CTA is a pure native <a> (zero popup blocker risk!)
    const whatsappUrl = useMemo(() => {
        const currentVehicle =
            PRICING_CONSTANTS.VEHICLE_TYPES.find(
                v => passengers <= v.maxPassengers && luggage <= v.maxLuggage
            ) || PRICING_CONSTANTS.VEHICLE_TYPES[PRICING_CONSTANTS.VEHICLE_TYPES.length - 1];

        const vehicleLabel = lang === 'he' ? currentVehicle.nameHe : currentVehicle.nameEn;
        const locationText = originName.trim() || effectiveCityName || (isRTL ? 'יתואם בצ׳אט' : 'To be confirmed in chat');
        const directionText = direction === 'to_airport'
            ? (isRTL ? 'לנתב״ג (המראה)' : 'To Ben Gurion Airport (Departure)')
            : (isRTL ? 'מנתב״ג (נחיתה)' : 'From Ben Gurion Airport (Arrival)');

        const lines: string[] = [];
        if (isRTL) {
            lines.push('היי מוניות גולדה, אשמח להזמין מונית:');
            lines.push(`כיוון: ${directionText}`);
            lines.push(`${direction === 'to_airport' ? 'כתובת / עיר איסוף' : 'יעד הנסיעה'}: ${locationText}`);
            if (flightTime) {
                lines.push(`${direction === 'to_airport' ? 'מועד המראה' : 'מועד נחיתה'}: ${flightTime.replace('T', ' ')}`);
            }
            if (flightNumber.trim()) lines.push(`מספר טיסה: ${flightNumber.trim()}`);
            lines.push(`נוסעים: ${passengers} (${vehicleLabel})`);
            lines.push(`מזוודות: ${luggage}`);
            if (babySeat) lines.push('כסא תינוק: כן');
            if (useRoute6) lines.push('כביש 6: כן');
            if (includeReturn) {
                lines.push('נסיעת חזור: כן — מעוניין גם בשריון חזור (הטבת הלוך-חזור VIP)');
                if (returnTime) lines.push(`מועד חזור משוער: ${returnTime.replace('T', ' ')}`);
            }
            if (direction === 'to_airport' && recommendedPickupTime) {
                lines.push(`שעת איסוף מומלצת: ${recommendedPickupTime}`);
            }
            if (price > 0) {
                lines.push(`הערכת מחיר באתר: ${hasVerifiedPlace ? '' : 'החל מ-'}${price}₪`);
            }
        } else {
            lines.push("Hi GoldaCabs, I'd like to book a taxi:");
            lines.push(`Direction: ${directionText}`);
            lines.push(`${direction === 'to_airport' ? 'Pickup' : 'Drop-off'}: ${locationText}`);
            if (flightTime) {
                lines.push(`${direction === 'to_airport' ? 'Departure' : 'Landing'}: ${flightTime.replace('T', ' ')}`);
            }
            if (flightNumber.trim()) lines.push(`Flight No: ${flightNumber.trim()}`);
            lines.push(`Passengers: ${passengers} (${vehicleLabel})`);
            lines.push(`Luggage: ${luggage}`);
            if (babySeat) lines.push('Baby Seat: Yes');
            if (useRoute6) lines.push('Highway 6: Yes');
            if (includeReturn) {
                lines.push('Return Trip: Yes — please include VIP round-trip return');
                if (returnTime) lines.push(`Est. Return: ${returnTime.replace('T', ' ')}`);
            }
            if (direction === 'to_airport' && recommendedPickupTime) {
                lines.push(`Recommended Pickup: ${recommendedPickupTime}`);
            }
            if (price > 0) {
                lines.push(`Website Estimate: ${hasVerifiedPlace ? '' : 'From '}₪${price}`);
            }
        }

        return buildWhatsAppUrl(lines.join('\n'));
    }, [direction, originName, effectiveCityName, flightTime, flightNumber, passengers, luggage, babySeat, useRoute6, includeReturn, returnTime, recommendedPickupTime, price, hasVerifiedPlace, isRTL, lang]);

    const handleTrackLead = () => {
        sendGAEvent({
            event: 'generate_lead',
            currency: 'ILS',
            value: Number.isFinite(price) ? Number(price) : 0,
            source_city: effectiveCityKey,
            page_type: cleanCityKey ? 'city_landing' : 'home',
            calculator_state: calculatorState,
            direction,
            cta_location: 'calculator',
            contact_method: 'whatsapp',
            pickup_location: originName || effectiveCityName || '',
            vehicle_type: breakdown?.vehicleName,
            passengers_count: passengers,
            luggage_count: luggage,
            use_route6: useRoute6 ? 'yes' : 'no',
            use_babyseat: babySeat ? 'yes' : 'no',
            pickup_time: recommendedPickupTime,
            page_language: lang
        });
        sendGAEvent({
            event: 'whatsapp_click',
            cta_location: 'calculator',
            source_city: effectiveCityKey,
            direction,
            page_language: lang
        });
    };

    const isPriceReady = Number.isFinite(price) && price > 0 && Number.isFinite(effectiveDistanceKm) && effectiveDistanceKm > 0;

    return (
        <div
            className={`w-full bg-[#111111]/90 backdrop-blur-xl border border-gold/20 rounded-3xl p-4 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.65)] relative overflow-hidden group ${isRTL ? 'text-right' : 'text-left'}`}
            dir={isRTL ? 'rtl' : 'ltr'}
        >
            {/* Subtle Gold Ambient Glow */}
            <div
                className={`absolute -top-24 w-48 h-48 bg-gold/15 rounded-full blur-3xl pointer-events-none transition-all duration-500 ${isRTL ? 'left-0' : 'right-0'}`}
            />

            <div className="relative z-10 space-y-4 sm:space-y-5">
                {/* Header */}
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                    <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
                        <Clock className="w-5 h-5 text-gold shrink-0" />
                        <span>{t.title}</span>
                    </h2>

                    {effectiveCityName && effectiveDistanceKm > 0 && (
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-[11px] font-semibold shrink-0">
                            <MapPin className="w-3 h-3" />
                            <span>{effectiveCityName}</span>
                        </div>
                    )}
                </div>

                {/* Direction Toggle (Departure vs Arrival) */}
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-black/50 border border-white/10 rounded-2xl">
                    <button
                        type="button"
                        onClick={() => setDirection('to_airport')}
                        className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                            direction === 'to_airport'
                                ? 'bg-gold text-[#050505] shadow-[0_0_15px_rgba(212,175,55,0.25)]'
                                : 'text-gray-400 hover:text-white'
                        }`}
                    >
                        <PlaneTakeoff className="w-4 h-4 shrink-0" />
                        <span>{t.to_airport}</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setDirection('from_airport')}
                        className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                            direction === 'from_airport'
                                ? 'bg-gold text-[#050505] shadow-[0_0_15px_rgba(212,175,55,0.25)]'
                                : 'text-gray-400 hover:text-white'
                        }`}
                    >
                        <PlaneLanding className="w-4 h-4 shrink-0" />
                        <span>{t.from_airport}</span>
                    </button>
                </div>

                {/* Address Selection */}
                <div className="space-y-1.5">
                    <label className="text-xs sm:text-sm text-gray-300 font-medium flex items-center justify-between">
                        <span>{direction === 'to_airport' ? t.pickup_label : t.destination_label}</span>
                        {hasVerifiedPlace ? (
                            <span className="text-emerald-400 text-[11px] font-semibold flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {isRTL ? 'כתובת מדויקת' : 'Exact route'}
                            </span>
                        ) : effectiveDistanceKm > 0 ? (
                            <span className="text-gold/80 text-[11px]">
                                {isRTL ? 'הערכה לפי עיר' : 'City estimate'}
                            </span>
                        ) : null}
                    </label>

                    <AddressAutocomplete
                        value={originName}
                        onChange={text => {
                            setOriginName(text);
                            if (!hasStartedInputRef.current) {
                                hasStartedInputRef.current = true;
                                sendGAEvent({
                                    event: 'address_selection_start',
                                    source_city: effectiveCityKey,
                                    page_type: cleanCityKey ? 'city_landing' : 'home',
                                    page_language: lang
                                });
                            }
                        }}
                        onPlaceSelected={handlePlaceSelected}
                        onResetVerification={handleResetVerification}
                        placeholder={
                            cityEntry
                                ? (isRTL ? `רחוב ב${cityEntry.name} (או השאירו עיר)...` : `Street in ${cityEntry.name} (optional)...`)
                                : t.pickup_placeholder
                        }
                        isRTL={isRTL}
                    />
                </div>

                {/* Flight & Date Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <label className="text-xs text-gray-400 font-medium">
                            {direction === 'to_airport' ? t.date_label : t.arrival_date_label}
                        </label>
                        <input
                            type="datetime-local"
                            value={flightTime}
                            onChange={e => setFlightTime(e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-gold/50 outline-none [color-scheme:dark] text-sm font-sans"
                        />
                    </div>

                    <div className="space-y-1.5 relative">
                        <label className="text-xs text-gray-400 font-medium">{t.flight_no_label}</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder={t.flight_no_placeholder}
                                value={flightNumber}
                                onChange={e => setFlightNumber(e.target.value.toUpperCase())}
                                className={`w-full bg-black/40 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-gold/50 outline-none placeholder:text-gray-600 transition-all uppercase text-sm ${isRTL ? 'pl-10' : 'pr-10'}`}
                            />
                            <Plane className={`absolute top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none ${isRTL ? 'left-3' : 'right-3'} ${isRTL ? 'rotate-[-45deg]' : 'rotate-[45deg]'}`} />
                        </div>
                    </div>
                </div>

                {/* Recommended Pickup / Arrival Flight Tracking Banner */}
                <AnimatePresence mode="wait">
                    {direction === 'to_airport' && effectiveDistanceKm > 0 && recommendedPickupTime ? (
                        <motion.div
                            key="departure-info"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            className="bg-white/5 border border-white/10 rounded-2xl px-3.5 py-3 flex items-center gap-3"
                        >
                            <div className="bg-gold/15 p-2 rounded-xl text-gold shrink-0">
                                <Clock className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                                <span className="text-[11px] text-gray-400 block">
                                    {isRTL ? 'איסוף מומלץ (3 שעות לפני המראה):' : 'Recommended pickup (3h before flight):'}
                                </span>
                                <div className="flex flex-wrap items-baseline gap-x-2">
                                    <span className="font-bold text-gold text-base font-mono">{recommendedPickupTime}</span>
                                    <span className="text-[11px] text-gray-400">
                                        {isRTL ? `• כ-${tripDuration} דק׳ נסיעה` : `• ~${tripDuration} min drive`}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ) : direction === 'from_airport' ? (
                        <motion.div
                            key="arrival-info"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            className="bg-emerald-500/10 border border-emerald-500/25 rounded-2xl px-3.5 py-3 flex items-center gap-3"
                        >
                            <div className="bg-emerald-500/20 p-2 rounded-xl text-emerald-400 shrink-0">
                                <ShieldCheck className="w-4 h-4" />
                            </div>
                            <div className="text-xs text-gray-200 leading-relaxed">
                                <span className="font-bold text-emerald-300">
                                    {isRTL ? 'מעקב טיסה בזמן אמת' : 'Live flight tracking included'}
                                </span>
                                <span className="block text-[11px] text-gray-300">
                                    {isRTL
                                        ? `הנהג ימתין לכם בטרמינל (ללא חיוב על עיכוב בטיסה)${tripDuration > 0 ? ` • כ-${tripDuration} דק׳ נסיעה` : ''}`
                                        : `Driver waits at terminal (no delay fee)${tripDuration > 0 ? ` • ~${tripDuration} min drive` : ''}`}
                                </span>
                            </div>
                        </motion.div>
                    ) : null}
                </AnimatePresence>

                {/* Passengers & Luggage Selectors */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-black/35 border border-white/10 p-3 rounded-2xl space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5 text-xs text-gray-300 font-medium">
                                <Users className="w-4 h-4 text-gold" />
                                {t.passengers}
                            </span>
                            <span className="font-extrabold text-white text-base font-mono">{passengers}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => setPassengers(Math.max(1, passengers - 1))}
                                className="flex-1 h-8 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 text-white flex items-center justify-center transition-all border border-white/10 cursor-pointer"
                                aria-label="Decrease passengers"
                            >
                                <Minus className="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setPassengers(Math.min(PRICING_CONSTANTS.MAX_PASSENGERS, passengers + 1))}
                                className="flex-1 h-8 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 text-white flex items-center justify-center transition-all border border-white/10 cursor-pointer"
                                aria-label="Increase passengers"
                            >
                                <Plus className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>

                    <div className="bg-black/35 border border-white/10 p-3 rounded-2xl space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5 text-xs text-gray-300 font-medium">
                                <Briefcase className="w-4 h-4 text-gold" />
                                {t.luggage}
                            </span>
                            <span className="font-extrabold text-white text-base font-mono">{luggage}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => setLuggage(Math.max(0, luggage - 1))}
                                className="flex-1 h-8 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 text-white flex items-center justify-center transition-all border border-white/10 cursor-pointer"
                                aria-label="Decrease luggage"
                            >
                                <Minus className="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setLuggage(Math.min(PRICING_CONSTANTS.MAX_LUGGAGE, luggage + 1))}
                                className="flex-1 h-8 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 text-white flex items-center justify-center transition-all border border-white/10 cursor-pointer"
                                aria-label="Increase luggage"
                            >
                                <Plus className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Compact Add-on Toggles */}
                <div className="flex flex-wrap gap-2">
                    {effectiveDistanceKm > 20 && (
                        <button
                            type="button"
                            onClick={() => setUseRoute6(!useRoute6)}
                            className={`flex-1 min-w-[140px] flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                                useRoute6
                                    ? 'bg-gold/15 border-gold/50 text-gold'
                                    : 'bg-black/30 border-white/10 text-gray-400 hover:border-white/20'
                            }`}
                        >
                            <span>{isRTL ? 'כביש 6 (הכי מהיר)' : 'Highway 6'}</span>
                            <span className="font-mono text-[11px]">
                                +{effectiveDistanceKm < 35 ? '20' : effectiveDistanceKm < 80 ? '40' : '50'}₪
                            </span>
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={() => setBabySeat(!babySeat)}
                        className={`flex-1 min-w-[140px] flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                            babySeat
                                ? 'bg-gold/15 border-gold/50 text-gold'
                                : 'bg-black/30 border-white/10 text-gray-400 hover:border-white/20'
                        }`}
                    >
                        <span>{isRTL ? 'כסא תינוק' : 'Baby seat'}</span>
                        <span className="font-mono text-[11px]">+{PRICING_CONSTANTS.BABY_SEAT_PRICE}₪</span>
                    </button>
                </div>

                {/* 1-Click Round-Trip Upsell Toggle */}
                <div className="space-y-2">
                    <button
                        type="button"
                        onClick={() => setIncludeReturn(!includeReturn)}
                        className={`w-full flex items-center justify-between gap-2 px-3.5 py-3 rounded-2xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                            includeReturn
                                ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.15)]'
                                : 'bg-gold/[0.06] border-gold/25 text-gold/95 hover:border-gold/50 hover:bg-gold/10'
                        }`}
                    >
                        <span className="text-start">
                            {isRTL
                                ? '✨ שריין גם איסוף בחזור מנתב״ג (הטבת הלוך-חזור VIP)'
                                : '✨ Add return pickup from TLV (VIP Round-Trip)'}
                        </span>
                        <span className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                            includeReturn ? 'bg-emerald-400 border-emerald-400 text-[#050505]' : 'border-gold/50'
                        }`}>
                            {includeReturn && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </span>
                    </button>

                    {includeReturn && (
                        <div className="bg-black/35 border border-emerald-500/25 rounded-2xl p-3 space-y-1.5">
                            <label className="text-[11px] text-emerald-200/90 font-medium block">
                                {isRTL
                                    ? 'מועד נחיתה / חזור משוער (אופציונלי — ניתן לעדכן גם בהמשך)'
                                    : 'Est. return landing time (optional — can confirm later)'}
                            </label>
                            <input
                                type="datetime-local"
                                value={returnTime}
                                onChange={e => setReturnTime(e.target.value)}
                                className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-white focus:border-emerald-400/60 outline-none [color-scheme:dark] text-xs sm:text-sm font-sans"
                            />
                        </div>
                    )}
                </div>

                {/* Total Price Display */}
                <div className="bg-black/55 border border-white/10 rounded-2xl p-4 flex items-center justify-between gap-3">
                    <div className="space-y-1">
                        <span className="text-xs sm:text-sm text-gray-300 font-medium block">
                            {isPriceReady
                                ? (hasVerifiedPlace ? t.total : (isRTL ? 'הערכת מחיר התחלתית' : 'Starting Estimate'))
                                : (isRTL ? 'הצעת מחיר מיידית' : 'Instant Quote')}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-gray-300">
                                {t.vat_included}
                            </span>
                            {breakdown?.vehicleMultiplier > 1 && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/15 text-gold border border-gold/25">
                                    {breakdown.vehicleName}
                                </span>
                            )}
                            {includeReturn && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-bold">
                                    {isRTL ? '+ שריון חזור VIP' : '+ VIP Return'}
                                </span>
                            )}
                            {breakdown?.tariff && breakdown.tariff !== 'A' && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-gold/90 flex items-center gap-0.5">
                                    <Info className="w-2.5 h-2.5" />
                                    {breakdown.tariff.includes('C')
                                        ? (isRTL ? 'תעריף שבת/חג' : 'Shabbat rate')
                                        : (isRTL ? 'תעריף לילה/סופ״ש' : 'Night rate')}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className={isRTL ? 'text-left' : 'text-right'}>
                        {isPriceReady ? (
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`${price}-${hasVerifiedPlace}`}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                >
                                    {!hasVerifiedPlace && (
                                        <span className="text-[11px] text-gold font-medium block">
                                            {isRTL ? 'החל מ-' : 'From '}
                                        </span>
                                    )}
                                    <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
                                        ₪{price}
                                    </span>
                                </motion.div>
                            </AnimatePresence>
                        ) : (
                            <span className="text-sm font-bold text-gold leading-tight block">
                                {isRTL ? 'מותאם אישית\nבוואטסאפ' : 'Custom quote\non WhatsApp'}
                            </span>
                        )}
                    </div>
                </div>

                {/* Primary 1-Tap Native WhatsApp Booking Button — NEVER LOCKED */}
                <div className="space-y-2 pt-1">
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleTrackLead}
                        className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] py-3.5 px-3 sm:px-4 rounded-2xl font-extrabold text-[13px] sm:text-[15px] transition-all shadow-[0_0_25px_rgba(37,211,102,0.35)] active:scale-[0.99] flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                        <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                        <span className="truncate">
                            {isPriceReady
                                ? (isRTL
                                    ? `הזמן מונית בוואטסאפ • ${hasVerifiedPlace ? '' : 'החל מ-'}₪${price}`
                                    : `Book on WhatsApp • ${hasVerifiedPlace ? '' : 'From '}₪${price}`)
                                : (isRTL
                                    ? 'קבל הצעת מחיר מיידית בוואטסאפ'
                                    : 'Get Instant Quote on WhatsApp')}
                        </span>
                    </a>

                    {/* 3 Peace-of-Mind Guarantees */}
                    <div className="grid grid-cols-3 gap-1.5 pt-2 text-[10px] sm:text-[11px] text-gray-300 text-center">
                        <div className="bg-white/[0.04] border border-white/10 rounded-xl px-1.5 py-2 leading-tight">
                            <span className="text-emerald-400 font-bold">✓ </span>
                            {isRTL ? 'פרטי נהג ערב לפני' : 'Driver info ahead'}
                        </div>
                        <div className="bg-white/[0.04] border border-white/10 rounded-xl px-1.5 py-2 leading-tight">
                            <span className="text-emerald-400 font-bold">✓ </span>
                            {isRTL ? 'המתנה חינם לעיכוב' : 'Free delay wait'}
                        </div>
                        <div className="bg-white/[0.04] border border-white/10 rounded-xl px-1.5 py-2 leading-tight">
                            <span className="text-emerald-400 font-bold">✓ </span>
                            {isRTL ? 'ביטול / שינוי חינם' : 'Free cancellation'}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
