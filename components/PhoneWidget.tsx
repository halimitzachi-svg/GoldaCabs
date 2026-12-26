'use client';

import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import { sendGAEvent } from '@next/third-parties/google';
import { CITIES } from '@/lib/cities';
import { SITE_CONFIG } from '@/lib/site-config';
import WhatsAppIcon, { buildWhatsAppUrl } from './WhatsAppIcon';

export default function PhoneWidget({ lang }: { lang?: 'he' | 'en' }) {
    const pathname = usePathname() || '/';
    const isEn = lang ? lang === 'en' : pathname.startsWith('/en');

    // Detect contextual city or service page for smart pre-filled WhatsApp message
    const taxiMatch = pathname.match(/\/taxi-([a-z0-9-]+)/i);
    const detectedCityKey = taxiMatch ? taxiMatch[1].toLowerCase() : null;
    const cityEntry = detectedCityKey ? CITIES[detectedCityKey] : null;

    let message = '';
    if (cityEntry) {
        message = isEn
            ? `Hi GoldaCabs, I'd like to book a taxi from ${cityEntry.en.name} to Ben Gurion Airport`
            : `היי מוניות גולדה, אשמח להזמין מונית מ${cityEntry.he.name} לנתב״ג`;
    } else if (pathname.includes('/large-taxi')) {
        message = isEn
            ? "Hi GoldaCabs, I'd like to book a large taxi / minivan to Ben Gurion Airport"
            : 'היי מוניות גולדה, אשמח להזמין מונית גדולה לנתב״ג';
    } else if (pathname.includes('/deliveries')) {
        message = isEn
            ? "Hi GoldaCabs, I'd like to book an express taxi delivery"
            : 'היי מוניות גולדה, אשמח להזמין משלוח אקספרס במונית';
    } else {
        message = isEn
            ? "Hi GoldaCabs, I'd like to book a taxi to/from Ben Gurion Airport"
            : 'היי מוניות גולדה, אשמח להזמין מונית לנתב״ג / מנתב״ג';
    }

    const whatsappUrl = buildWhatsAppUrl(message);

    const trackWhatsApp = () => {
        sendGAEvent({
            event: 'whatsapp_click',
            cta_location: 'sticky_dock',
            source_city: detectedCityKey || 'general',
            page_language: isEn ? 'en' : 'he'
        });
    };

    const trackCall = () => {
        sendGAEvent({
            event: 'click_phone_widget',
            cta_location: 'sticky_dock',
            source_city: detectedCityKey || 'general',
            page_language: isEn ? 'en' : 'he'
        });
    };

    return (
        <>
            {/* Mobile Sticky Glass Bottom Dock */}
            <div
                className="md:hidden fixed bottom-3 inset-x-3 z-40 flex items-center gap-2.5 p-2 rounded-2xl bg-[#0c0c0c]/90 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.8)]"
                dir={isEn ? 'ltr' : 'rtl'}
            >
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={trackWhatsApp}
                    className="flex-1 bg-[#25D366] active:scale-[0.98] text-[#050505] font-extrabold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-sm shadow-[0_0_20px_rgba(37,211,102,0.3)] transition-transform"
                >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span>{isEn ? 'Book on WhatsApp' : 'הזמנה מהירה בוואטסאפ'}</span>
                </a>
                <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    onClick={trackCall}
                    className="w-11 h-11 rounded-xl bg-white/10 active:scale-95 border border-gold/30 text-gold flex items-center justify-center shrink-0 transition-transform"
                    aria-label={isEn ? 'Call GoldaCabs' : 'חיוג למוניות גולדה'}
                >
                    <Phone className="w-5 h-5" />
                </a>
            </div>

            {/* Desktop Floating WhatsApp & Call Pills */}
            <div
                className="hidden md:flex fixed bottom-6 right-6 z-50 flex-col items-end gap-3"
                dir={isEn ? 'ltr' : 'rtl'}
            >
                <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    onClick={trackCall}
                    className="flex items-center gap-2 bg-surface/90 hover:bg-surface border border-gold/30 text-gold text-xs font-bold px-4 py-2 rounded-full shadow-lg backdrop-blur-md transition-all hover:scale-105"
                    aria-label={isEn ? 'Call GoldaCabs' : 'חיוג למוניות גולדה'}
                >
                    <Phone className="w-3.5 h-3.5" />
                    <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                </a>

                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={trackWhatsApp}
                    className="bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold px-5 py-3.5 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.35)] flex items-center gap-2.5 transition-all hover:scale-105 active:scale-95"
                    aria-label={isEn ? 'Book via WhatsApp' : 'הזמנה בוואטסאפ'}
                >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span className="text-sm">{isEn ? 'WhatsApp 24/7' : 'הזמנה בוואטסאפ 24/7'}</span>
                </a>
            </div>
        </>
    );
}
