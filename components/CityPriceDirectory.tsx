'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Clock, MapPin, X } from 'lucide-react';
import { sendGAEvent } from '@next/third-parties/google';
import { CITIES } from '@/lib/cities';
import WhatsAppIcon, { buildWhatsAppUrl } from './WhatsAppIcon';

const REGION_TABS = {
    he: [
        { key: 'all', label: 'הכל' },
        { key: 'central', label: 'מרכז וגוש דן' },
        { key: 'sharon', label: 'אזור השרון' },
        { key: 'jerusalem', label: 'ירושלים והסביבה' },
        { key: 'north', label: 'חיפה והצפון' },
        { key: 'south', label: 'דרום ושפלה' }
    ],
    en: [
        { key: 'all', label: 'All' },
        { key: 'central', label: 'Central & Tel Aviv' },
        { key: 'sharon', label: 'Sharon Area' },
        { key: 'jerusalem', label: 'Jerusalem Area' },
        { key: 'north', label: 'Haifa & North' },
        { key: 'south', label: 'South' }
    ]
} as const;

type RegionKey = 'all' | 'central' | 'sharon' | 'jerusalem' | 'north' | 'south';

export default function CityPriceDirectory({ lang = 'he' }: { lang?: 'he' | 'en' }) {
    const isEn = lang === 'en';
    const [query, setQuery] = useState('');
    const [selectedRegion, setSelectedRegion] = useState<RegionKey>('all');

    const tabs = isEn ? REGION_TABS.en : REGION_TABS.he;

    const citiesList = useMemo(() => {
        return Object.entries(CITIES)
            .map(([slug, entry]) => ({
                slug,
                name: entry.he.name,
                enName: entry.en.name,
                price: entry.he.price,
                distance: entry.he.distance,
                duration: entry.he.duration,
                enDuration: entry.en.duration,
                region: entry.he.region || 'central'
            }))
            .sort((a, b) =>
                isEn
                    ? a.enName.localeCompare(b.enName, 'en')
                    : a.name.localeCompare(b.name, 'he')
            );
    }, [isEn]);

    const filteredCities = useMemo(() => {
        const q = query.trim().toLowerCase();
        return citiesList.filter((city) => {
            const matchesRegion = selectedRegion === 'all' || city.region === selectedRegion;
            const matchesQuery =
                !q ||
                city.name.toLowerCase().includes(q) ||
                city.enName.toLowerCase().includes(q) ||
                city.slug.includes(q);
            return matchesRegion && matchesQuery;
        });
    }, [citiesList, query, selectedRegion]);

    return (
        <div className="space-y-6" dir={isEn ? 'ltr' : 'rtl'}>
            {/* Search & Region Filter Controls */}
            <div className="space-y-3 bg-surface/80 backdrop-blur-xl border border-white/10 rounded-3xl p-4 sm:p-5">
                <div className="relative">
                    <Search className={`w-5 h-5 text-gold absolute top-1/2 -translate-y-1/2 pointer-events-none ${isEn ? 'left-4' : 'right-4'}`} />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={
                            isEn
                                ? 'Search city or town (e.g. Tel Aviv, Netanya, Jerusalem...)'
                                : 'חיפוש עיר או יישוב (למשל: נתניה, שוהם, חיפה...)'
                        }
                        className={`w-full bg-black/50 border border-white/10 rounded-2xl py-3.5 text-white placeholder:text-gray-500 text-sm sm:text-base focus:outline-none focus:border-gold/60 transition-colors ${isEn ? 'pl-12 pr-10' : 'pr-12 pl-10'}`}
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery('')}
                            className={`absolute top-1/2 -translate-y-1/2 text-gray-400 hover:text-white p-1 cursor-pointer ${isEn ? 'right-3.5' : 'left-3.5'}`}
                            aria-label={isEn ? 'Clear search' : 'נקה חיפוש'}
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {/* Horizontally scrollable region pills on mobile */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {tabs.map((tab) => {
                        const isActive = selectedRegion === tab.key;
                        return (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() => setSelectedRegion(tab.key)}
                                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
                                    isActive
                                        ? 'bg-gold text-[#050505] border-gold shadow-[0_0_15px_rgba(212,175,55,0.25)]'
                                        : 'bg-white/5 text-gray-300 border-white/10 hover:border-gold/40 hover:text-white'
                                }`}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                <p className="text-xs text-gray-400 px-1">
                    {isEn ? (
                        <>
                            Showing <span className="text-white font-bold font-mono">{filteredCities.length}</span> cities with transparent starting rates to TLV Airport
                        </>
                    ) : (
                        <>
                            מוצגים <span className="text-white font-bold font-mono">{filteredCities.length}</span> יישובים עם מחיר התחלתי שקוף לנתב״ג
                        </>
                    )}
                </p>
            </div>

            {/* Mobile-First Cards Grid */}
            {filteredCities.length === 0 ? (
                <div className="text-center bg-white/5 border border-white/10 rounded-3xl p-8 space-y-4">
                    <p className="text-gray-300 font-medium">
                        {isEn
                            ? `We couldn't find "${query}" in our quick list — we cover all cities across Israel!`
                            : `לא מצאנו את היישוב "${query}" ברשימה המהירה — אנחנו מגיעים לכל יישוב בישראל!`}
                    </p>
                    <a
                        href={buildWhatsAppUrl(
                            isEn
                                ? `Hi GoldaCabs, I'd like a quote for a taxi from ${query} to Ben Gurion Airport`
                                : `היי מוניות גולדה, אשמח להצעת מחיר למונית מ${query} לנתב״ג`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold px-6 py-3 rounded-2xl text-sm"
                    >
                        <WhatsAppIcon className="w-5 h-5" />
                        <span>{isEn ? `Get quote for ${query}` : `בדקו מחיר ל${query} בוואטסאפ`}</span>
                    </a>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {filteredCities.map((city) => {
                        const displayName = isEn ? city.enName : city.name;
                        const displayDuration = isEn ? city.enDuration : city.duration;
                        const waUrl = buildWhatsAppUrl(
                            isEn
                                ? `Hi GoldaCabs, I'd like to book a taxi from ${city.enName} to Ben Gurion Airport (starting from ₪${city.price})`
                                : `היי מוניות גולדה, אשמח להזמין מונית מ${city.name} לנתב״ג (ראיתי במחירון החל מ-${city.price}₪)`
                        );
                        return (
                            <div
                                key={city.slug}
                                className="bg-surface/65 hover:bg-surface border border-white/10 hover:border-gold/35 rounded-2xl p-4 flex items-center justify-between gap-3 transition-all"
                            >
                                <Link
                                    href={isEn ? `/en/taxi-${city.slug}` : `/taxi-${city.slug}`}
                                    className="min-w-0 flex-1 group"
                                >
                                    <h3 className="font-bold text-white group-hover:text-gold transition-colors text-base truncate">
                                        {isEn ? `${displayName} ↔ TLV` : `מונית מ${displayName} לנתב״ג`}
                                    </h3>
                                    <div className="flex items-center gap-2.5 text-xs text-gray-400 mt-1">
                                        <span className="inline-flex items-center gap-1">
                                            <MapPin className="w-3 h-3 text-gold/70" />
                                            {city.distance} {isEn ? 'km' : 'ק״מ'}
                                        </span>
                                        <span className="inline-flex items-center gap-1">
                                            <Clock className="w-3 h-3 text-gold/70" />
                                            {isEn ? `~${displayDuration}` : `כ-${displayDuration}`}
                                        </span>
                                    </div>
                                </Link>

                                <div className="flex items-center gap-2.5 shrink-0">
                                    <div className={isEn ? 'text-right' : 'text-left'}>
                                        <span className="text-[10px] text-gray-400 block leading-none">
                                            {isEn ? 'From' : 'החל מ-'}
                                        </span>
                                        <span className="text-lg font-extrabold text-gold font-mono">
                                            ₪{city.price}
                                        </span>
                                    </div>

                                    <a
                                        href={waUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() =>
                                            sendGAEvent({
                                                event: 'whatsapp_click',
                                                cta_location: 'price_list_row',
                                                source_city: city.slug,
                                                page_language: lang
                                            })
                                        }
                                        className="bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 text-[#050505] font-extrabold px-3 py-2.5 rounded-xl flex items-center gap-1.5 text-xs shadow-[0_0_15px_rgba(37,211,102,0.2)] transition-all"
                                        aria-label={isEn ? `Book taxi from ${displayName} on WhatsApp` : `הזמנת מונית מ${displayName} לנתב״ג בוואטסאפ`}
                                    >
                                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                                        <span className="hidden xs:inline sm:inline">{isEn ? 'Book' : 'וואטסאפ'}</span>
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
