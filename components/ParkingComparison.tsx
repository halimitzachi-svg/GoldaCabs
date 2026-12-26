'use client';

import { useState } from 'react';
import { Car, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { sendGAEvent } from '@next/third-parties/google';
import WhatsAppIcon, { buildWhatsAppUrl } from './WhatsAppIcon';

const DAY_PRESETS = [4, 7, 10, 14];
const PARKING_RATE_PER_DAY = 55;
const FUEL_AND_WEAR = 90;

export default function ParkingComparison() {
    const [days, setDays] = useState(8);

    const parkingTotal = days * PARKING_RATE_PER_DAY + FUEL_AND_WEAR;
    const taxiEstimateLow = 250;
    const taxiEstimateHigh = 350;

    const whatsappUrl = buildWhatsAppUrl(
        `היי מוניות גולדה, אני טס ל-${days} ימים ומעדיף מונית VIP במקום חניה לטווח ארוך בנתב״ג. אשמח להצעת מחיר הלוך-חזור`
    );

    return (
        <section className="py-14 md:py-20 relative overflow-hidden" dir="rtl">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="bg-gradient-to-br from-[#141414] via-[#101010] to-[#0a0a0a] border border-gold/25 rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl space-y-6 sm:space-y-8">
                    <div className="text-center space-y-2 max-w-2xl mx-auto">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-bold">
                            חישוב חכם לפני טיסה
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
                            מונית לנתב״ג או חניה לטווח ארוך?
                        </h2>
                        <p className="text-gray-400 text-xs sm:text-base">
                            בדקו כמה באמת עולה להשאיר את הרכב בחניון בנתב״ג — כולל דלק וזמן המתנה לשאטל
                        </p>
                    </div>

                    {/* Days Selector */}
                    <div className="max-w-lg mx-auto space-y-3 bg-black/40 border border-white/10 rounded-2xl p-4 sm:p-5">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-300 font-medium">לכמה ימים אתם טסים?</span>
                            <span className="text-gold font-extrabold text-lg font-mono">{days} ימים</span>
                        </div>

                        <input
                            type="range"
                            min={3}
                            max={14}
                            value={days}
                            onChange={(e) => setDays(Number(e.target.value))}
                            className="w-full accent-[#D4AF37] cursor-pointer"
                            aria-label="מספר ימי חניה"
                        />

                        <div className="grid grid-cols-4 gap-2 pt-1">
                            {DAY_PRESETS.map((preset) => (
                                <button
                                    key={preset}
                                    type="button"
                                    onClick={() => setDays(preset)}
                                    className={`py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                        days === preset
                                            ? 'bg-gold text-[#050505] border-gold'
                                            : 'bg-white/5 text-gray-300 border-white/10 hover:border-gold/40'
                                    }`}
                                >
                                    {preset} ימים
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Side-by-Side Comparison */}
                    <div className="grid md:grid-cols-2 gap-4">
                        {/* Parking Column */}
                        <div className="bg-black/40 border border-white/10 rounded-2xl p-5 sm:p-6 space-y-4">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 text-gray-300 font-bold text-base sm:text-lg">
                                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                                    <span>חניון טווח ארוך + רכב פרטי</span>
                                </div>
                            </div>

                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl sm:text-4xl font-extrabold text-gray-200 font-mono">
                                    כ-₪{parkingTotal}
                                </span>
                                <span className="text-xs text-gray-400">
                                    ({days} ימים × ~55₪ + דלק ~90₪)
                                </span>
                            </div>

                            <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                                <li className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-amber-400/80 shrink-0" />
                                    <span>35–45 דק׳ המתנה לשאטל עם מזוודות וילדים</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Car className="w-4 h-4 text-amber-400/80 shrink-0" />
                                    <span>נהיגה עייפה הביתה אחרי נחיתה ב-02:00 בלילה</span>
                                </li>
                            </ul>
                        </div>

                        {/* GoldaCabs Column */}
                        <div className="bg-gradient-to-br from-gold/10 to-emerald-500/5 border border-gold/40 rounded-2xl p-5 sm:p-6 space-y-4 shadow-[0_0_25px_rgba(212,175,55,0.1)]">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 text-white font-extrabold text-base sm:text-lg">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                                    <span>מונית VIP גולדה מדלת הבית</span>
                                </div>
                                <span className="text-[11px] font-bold bg-gold text-[#050505] px-2.5 py-0.5 rounded-full shrink-0">
                                    הכי חכם
                                </span>
                            </div>

                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl sm:text-3xl font-extrabold text-gold font-mono">
                                    החל מ-₪{taxiEstimateLow}–{taxiEstimateHigh}
                                </span>
                                <span className="text-xs text-gray-300">לכיוון (מרכז / שרון)</span>
                            </div>

                            <ul className="space-y-2 text-xs sm:text-sm text-gray-200">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                    <span>0 דק׳ המתנה לשאטל — יורדים ישר בשער טרמינל 3</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                    <span>ניטור טיסה חי בחזור + הטבת הלוך-חזור VIP</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="flex justify-center pt-1">
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                                sendGAEvent({
                                    event: 'whatsapp_click',
                                    cta_location: 'parking_comparison',
                                    trip_days: days,
                                    page_language: 'he'
                                })
                            }
                            className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold px-7 py-4 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(37,211,102,0.3)] transition-all active:scale-[0.99]"
                        >
                            <WhatsAppIcon className="w-5 h-5 shrink-0" />
                            <span>דלגו על החניון והשאטל — שריינו מונית בוואטסאפ</span>
                        </a>
                    </div>

                    <p className="text-[10px] sm:text-xs text-gray-500 text-center">
                        *עלות החניון מחושבת לפי הערכה ממוצעת של חניה לטווח ארוך בנתב״ג ודלק הלוך-חזור. המחיר הסופי למונית נקבע מראש לפי עיר ושעה.
                    </p>
                </div>
            </div>
        </section>
    );
}
