import { ShieldCheck, Star, Clock, ChevronDown, Zap } from "lucide-react";
import PriceCalculator from "./PriceCalculator";
import HeroVideo from "./HeroVideo";
import { dictionary, Locale } from '@/lib/dictionary';
import AnalyticsLink from "./AnalyticsLink";
import WhatsAppIcon, { buildWhatsAppUrl } from "./WhatsAppIcon";

type Props = {
    lang?: Locale;
    isSubPage?: boolean;
    customTitle?: string;
    customSubtitle?: string;
    citySlug?: string;
    defaultPassengers?: number;
    defaultLuggage?: number;
    defaultBabySeat?: boolean;
};

function renderHighlightedTitle(title: string, isSubPage: boolean) {
    if (!isSubPage) {
        // Default home titles: "מוניות גולדה" or "Golda Cabs"
        if (title.includes('גולדה')) {
            const parts = title.split('גולדה');
            return (
                <>
                    {parts[0]}
                    <span className="text-transparent bg-clip-text bg-gradient-to-l from-gold via-[#F4E085] to-gold text-glow-gold">
                        גולדה
                    </span>
                    {parts[1]}
                </>
            );
        }
        if (title.includes('Golda Cabs')) {
            return (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-[#F4E085] to-gold text-glow-gold">
                    {title}
                </span>
            );
        }
    }

    // Subpages: highlight airport keyword cleanly inline
    const airportTokens = ['לנתב"ג', 'לנתב״ג', 'Ben Gurion'];
    for (const token of airportTokens) {
        if (title.includes(token)) {
            const idx = title.indexOf(token);
            return (
                <>
                    {title.slice(0, idx)}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-[#F4E085] to-gold">
                        {token}
                    </span>
                    {title.slice(idx + token.length)}
                </>
            );
        }
    }

    return title;
}

export default function Hero({
    lang = 'he',
    isSubPage = false,
    customTitle,
    customSubtitle,
    citySlug,
    defaultPassengers,
    defaultLuggage,
    defaultBabySeat
}: Props) {
    const t = dictionary[lang].hero;
    const isRTL = lang === 'he';

    const displayTitle = customTitle || t.title;
    const displaySubtitle = customSubtitle || t.subtitle;

    const whatsappMsg = isRTL
        ? `היי מוניות גולדה, אשמח להזמין מונית${customTitle ? ` (${customTitle})` : ' לנתב״ג / מנתב״ג'}`
        : `Hi GoldaCabs, I'd like to book a taxi${customTitle ? ` (${customTitle})` : ' to/from Ben Gurion Airport'}`;

    return (
        <section className="relative min-h-0 lg:min-h-[92vh] flex items-start pt-20 pb-10 sm:pt-24 sm:pb-14 lg:pt-28 lg:pb-20 overflow-hidden w-full">
            {/* Background Layer: capped height on mobile for sharp look & fast render */}
            <div className="absolute inset-x-0 top-0 h-[420px] lg:inset-0 lg:h-full w-full overflow-hidden pointer-events-none">
                <div className="absolute inset-0 w-full h-full z-0">
                    {isSubPage ? (
                        <img
                            src="/hero-poster.webp"
                            alt="GoldaCabs Premium Taxi"
                            className="w-full h-full object-cover object-center opacity-80"
                            loading="eager"
                        />
                    ) : (
                        <HeroVideo />
                    )}
                </div>

                {/* High-contrast luxury dark scrim */}
                <div className="absolute inset-0 bg-black/75 z-10" />
                <div className="absolute inset-0 bg-dark-bg/55 z-10 mix-blend-multiply" />
                <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-dark-bg via-dark-bg/95 to-transparent z-20" />
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:18px_18px] z-20" />
            </div>

            <div className="w-full max-w-7xl mx-auto px-4 relative z-30">
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Hero Copy Column */}
                    <div
                        className="lg:col-span-7 lg:pt-8 space-y-4 sm:space-y-5 lg:space-y-6 text-center lg:text-start"
                        dir={isRTL ? 'rtl' : 'ltr'}
                    >
                        {/* Verified Rating + 24/7 Pill */}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-gold/25 backdrop-blur-md text-xs sm:text-sm font-medium mx-auto lg:mx-0">
                            <span className="inline-flex items-center gap-1 text-gold font-bold">
                                <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                                5.0
                            </span>
                            <span className="text-gray-200">
                                {isRTL ? 'בגוגל (18+ ביקורות)' : 'on Google (18+ reviews)'}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-gold/60" />
                            <span className="text-emerald-400 font-semibold">
                                {isRTL ? 'זמינות 24/7' : '24/7 VIP'}
                            </span>
                        </div>

                        {/* Primary H1 */}
                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] text-white tracking-tight">
                            {renderHighlightedTitle(displayTitle, isSubPage)}
                        </h1>

                        {/* Subtitle */}
                        <p className="text-sm sm:text-base lg:text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                            {displaySubtitle}
                        </p>

                        {/* Mobile-First CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-1">
                            <AnalyticsLink
                                href={buildWhatsAppUrl(whatsappMsg)}
                                eventName="whatsapp_click"
                                eventParams={{
                                    link_type: 'whatsapp_hero',
                                    cta_location: 'hero',
                                    source_city: citySlug || 'general',
                                    page_language: lang
                                }}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold px-6 py-3.5 sm:px-8 sm:py-4 rounded-2xl text-base sm:text-lg transition-all flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(37,211,102,0.35)] active:scale-[0.99] w-full sm:w-auto"
                            >
                                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                                <span>{t.cta}</span>
                            </AnalyticsLink>

                            <a
                                href="#calculator"
                                className="bg-white/[0.07] hover:bg-white/[0.12] border border-gold/30 text-white font-semibold px-6 py-3.5 sm:px-7 sm:py-4 rounded-2xl text-sm sm:text-base transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
                            >
                                <span>{isRTL ? 'מחשבון מחיר מדויק' : 'Fare Calculator'}</span>
                                <ChevronDown className="w-4 h-4 text-gold" />
                            </a>
                        </div>

                        {/* Micro-copy */}
                        <p className="text-xs text-gray-300/90 flex items-center justify-center lg:justify-start gap-1.5 flex-wrap">
                            <Zap className="w-3.5 h-3.5 text-gold shrink-0" />
                            <span>
                                {isRTL
                                    ? 'מענה אנושי בוואטסאפ תוך דקה • מחיר שקוף מראש • מזומן / Bit / Paybox'
                                    : 'Human reply in ~1 min • Transparent fixed fare • Cash / Bit / Paybox'}
                            </span>
                        </p>

                        {/* Compact Trust Chips */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 pt-2">
                            {[
                                { icon: ShieldCheck, label: isRTL ? 'נהגים מורשים' : 'Licensed Drivers' },
                                { icon: Clock, label: isRTL ? 'ניטור טיסות חי' : 'Live Flight Tracking' },
                                { icon: Star, label: isRTL ? 'רכבים מרווחים וחדישים' : 'Modern VIP Fleet' }
                            ].map((item, idx) => (
                                <div
                                    key={idx}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-[11px] sm:text-xs text-gray-200 font-medium"
                                >
                                    <item.icon className="w-3.5 h-3.5 text-gold shrink-0" />
                                    <span>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Single Calculator Instance for Both Mobile & Desktop */}
                    <div id="calculator" className="lg:col-span-5 w-full scroll-mt-20">
                        <div className="relative max-w-md mx-auto lg:max-w-none">
                            <div className="absolute -inset-1 bg-gold-gradient rounded-3xl opacity-15 blur-xl pointer-events-none" />
                            <PriceCalculator
                                lang={lang}
                                citySlug={citySlug}
                                defaultPassengers={defaultPassengers}
                                defaultLuggage={defaultLuggage}
                                defaultBabySeat={defaultBabySeat}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
