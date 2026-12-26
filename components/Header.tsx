'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Globe } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import WhatsAppIcon, { buildWhatsAppUrl } from './WhatsAppIcon';

export default function Header({ lang = 'he' }: { lang: 'he' | 'en' }) {
    const pathname = usePathname() || '/';
    const isHe = lang === 'he';

    // Compute alternate language target URL
    let targetUrl = '/';
    if (isHe) {
        if (pathname === '/') {
            targetUrl = '/en';
        } else if (pathname === '/price-list') {
            targetUrl = '/en/price-list';
        } else if (pathname === '/large-taxi') {
            targetUrl = '/en/large-taxi';
        } else if (pathname.startsWith('/taxi-')) {
            targetUrl = `/en${pathname}`;
        } else {
            targetUrl = '/en';
        }
    } else {
        if (pathname === '/en' || pathname === '/en/') {
            targetUrl = '/';
        } else if (pathname === '/en/price-list') {
            targetUrl = '/price-list';
        } else if (pathname === '/en/large-taxi') {
            targetUrl = '/large-taxi';
        } else if (pathname.startsWith('/en/taxi-')) {
            targetUrl = pathname.replace('/en', '');
        } else {
            targetUrl = '/';
        }
    }

    const headerWhatsappUrl = buildWhatsAppUrl(
        isHe
            ? 'היי מוניות גולדה, אשמח להזמין מונית לנתב״ג'
            : "Hi GoldaCabs, I'd like to book an airport taxi"
    );

    return (
        <header className="fixed top-0 left-0 right-0 w-full max-w-[100vw] z-50 bg-dark-bg/85 backdrop-blur-md border-b border-white/10 transition-all overflow-x-clip">
            <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
                {/* Brand Logo */}
                <Link
                    href={isHe ? '/' : '/en'}
                    className="flex items-center gap-1.5 sm:gap-2 text-base sm:text-xl font-extrabold tracking-tight group shrink-0"
                >
                    <span className="text-white group-hover:text-gold transition-colors whitespace-nowrap">
                        {isHe ? SITE_CONFIG.name : SITE_CONFIG.nameEn}
                    </span>
                    <span className="hidden sm:inline-flex text-[11px] px-2 py-0.5 rounded-full bg-gold/10 text-gold border border-gold/20 font-medium">
                        VIP
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-300">
                    {isHe ? (
                        <>
                            <Link href="/price-list" className="hover:text-gold transition-colors">
                                מחירון לנתב״ג
                            </Link>
                            <Link href="/large-taxi" className="hover:text-gold transition-colors">
                                מוניות גדולות
                            </Link>
                            <Link href="/business" className="hover:text-gold transition-colors">
                                עסקים
                            </Link>
                            <Link href="/deliveries" className="hover:text-gold transition-colors">
                                משלוחים
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link href="/en/price-list" className="hover:text-gold transition-colors">
                                Price List
                            </Link>
                            <Link href="/en/large-taxi" className="hover:text-gold transition-colors">
                                Large Vans
                            </Link>
                            <a href="#reviews" className="hover:text-gold transition-colors">
                                Reviews
                            </a>
                        </>
                    )}
                </nav>

                {/* Actions: Price List (mobile), WhatsApp, Phone & Language Switcher */}
                <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                    <Link
                        href={isHe ? '/price-list' : '/en/price-list'}
                        className="md:hidden text-[11px] font-semibold text-gray-200 hover:text-gold bg-white/5 border border-white/10 px-2 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                    >
                        {isHe ? 'מחירון' : 'Rates'}
                    </Link>

                    {/* Compact WhatsApp Icon Button */}
                    <a
                        href={headerWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-8 h-8 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 gap-1.5 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#25D366] text-xs font-bold transition-all shrink-0"
                        aria-label={isHe ? 'וואטסאפ ישיר' : 'Direct WhatsApp'}
                        title={isHe ? 'וואטסאפ ישיר' : 'Direct WhatsApp'}
                    >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span className="hidden lg:inline">{isHe ? 'וואטסאפ' : 'WhatsApp'}</span>
                    </a>

                    {/* Call Button */}
                    <a
                        href={`tel:${SITE_CONFIG.phone}`}
                        className="flex items-center gap-1.5 text-xs md:text-sm font-semibold text-white/90 hover:text-gold bg-white/5 hover:bg-white/10 border border-white/10 px-2 sm:px-3 py-1.5 rounded-full transition-all shrink-0"
                        title={isHe ? 'חיוג ישיר' : 'Call direct'}
                        aria-label={isHe ? 'חיוג ישיר' : 'Call direct'}
                    >
                        <Phone className="w-3.5 h-3.5 text-gold" />
                        <span className="hidden sm:inline" dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                    </a>

                    {/* Language Switcher */}
                    <a
                        href={targetUrl}
                        className="flex items-center gap-1 text-[11px] sm:text-xs font-bold text-dark-bg bg-gold hover:bg-gold-hover px-2 sm:px-3 py-1.5 rounded-full transition-all shadow-[0_0_12px_rgba(212,175,55,0.2)] shrink-0"
                        title={isHe ? 'Switch to English' : 'עבור לעברית'}
                    >
                        <Globe className="w-3 h-3 shrink-0" />
                        <span>{isHe ? 'EN' : 'עב'}</span>
                    </a>
                </div>
            </div>
        </header>
    );
}
