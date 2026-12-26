'use client';

import { useEffect, useState } from 'react';
import { Sparkles, X } from 'lucide-react';

export default function PartnerRefTracker({ lang = 'he' }: { lang?: 'he' | 'en' }) {
    const [activeBannerRef, setActiveBannerRef] = useState<string | null>(null);
    const isEn = lang === 'en';

    useEffect(() => {
        if (typeof window === 'undefined') return;

        // 1. Detect ?ref= or ?partner= from URL (no useSearchParams so static SSG stays clean)
        try {
            const params = new URLSearchParams(window.location.search);
            const rawRef = params.get('ref') || params.get('partner');
            if (rawRef) {
                const clean = rawRef.replace(/[^a-zA-Z0-9_\-\u0590-\u05FF]/g, '').slice(0, 40);
                if (clean) {
                    localStorage.setItem('golda_partner_ref', clean);
                    setActiveBannerRef(clean);
                }
            }
        } catch {
            // ignore storage/URL errors
        }

        // 2. Capture-phase click listener to tag ANY wa.me link automatically
        const handleCaptureClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const anchor = target?.closest?.('a');
            if (!anchor) return;

            const href = anchor.getAttribute('href') || '';
            if (!href.startsWith('https://wa.me/')) return;

            let savedRef: string | null = null;
            try {
                savedRef = localStorage.getItem('golda_partner_ref');
            } catch {
                return;
            }
            if (!savedRef) return;

            try {
                const url = new URL(href);
                const currentText = url.searchParams.get('text') || '';
                const tagHe = `קוד הפניה: ${savedRef}`;
                const tagEn = `Partner Ref: ${savedRef}`;
                if (!currentText.includes(tagHe) && !currentText.includes(tagEn)) {
                    const isEnPage = window.location.pathname.startsWith('/en');
                    const suffix = isEnPage ? `\n(${tagEn})` : `\n(${tagHe})`;
                    url.searchParams.set('text', currentText + suffix);
                    anchor.setAttribute('href', url.toString());
                }
            } catch {
                // ignore malformed URL
            }
        };

        document.addEventListener('click', handleCaptureClick, true);
        return () => {
            document.removeEventListener('click', handleCaptureClick, true);
        };
    }, []);

    if (!activeBannerRef) return null;

    return (
        <div
            className="fixed top-[72px] left-1/2 -translate-x-1/2 z-40 max-w-[92vw]"
            dir={isEn ? 'ltr' : 'rtl'}
        >
            <div className="inline-flex items-center gap-2 bg-[#121212]/95 backdrop-blur-md border border-gold/40 text-gold text-xs font-bold px-3.5 py-2 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                    {isEn ? 'VIP Partner Priority Active' : 'הטבת הזמנה VIP פעילה'}
                </span>
                <button
                    type="button"
                    onClick={() => setActiveBannerRef(null)}
                    className="text-gray-400 hover:text-white p-0.5 cursor-pointer"
                    aria-label={isEn ? 'Dismiss' : 'סגור'}
                >
                    <X className="w-3.5 h-3.5" />
                </button>
            </div>
        </div>
    );
}
