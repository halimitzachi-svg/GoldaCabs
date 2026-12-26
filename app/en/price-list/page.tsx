import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ShieldCheck, CreditCard, Users, ArrowRight, Info } from 'lucide-react';
import CityPriceDirectory from '@/components/CityPriceDirectory';
import AnalyticsLink from '@/components/AnalyticsLink';
import WhatsAppIcon, { buildWhatsAppUrl } from '@/components/WhatsAppIcon';
import { getBusinessSchema, getFAQSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'Ben Gurion Airport Taxi Rates 2026 | Fixed Price List | GoldaCabs',
    description: 'Check 2026 Ben Gurion Airport (TLV) taxi rates from 80+ Israeli cities including Tel Aviv, Jerusalem, Haifa, Netanya & Herzliya. Instant WhatsApp booking 24/7.',
    keywords: [
        'ben gurion airport taxi rates',
        'tlv airport taxi prices 2026',
        'taxi from tel aviv to airport price',
        'taxi from jerusalem to ben gurion price',
        'israel airport transfer cost'
    ],
    alternates: {
        canonical: 'https://www.goldacabs.co.il/en/price-list',
        languages: {
            'he-IL': 'https://www.goldacabs.co.il/price-list',
            'en-IL': 'https://www.goldacabs.co.il/en/price-list',
        }
    },
    openGraph: {
        title: 'Ben Gurion Airport (TLV) Taxi Price List 2026 | GoldaCabs VIP',
        description: 'Transparent starting taxi fares from every major city in Israel to TLV Airport. Book directly on WhatsApp 24/7.',
        url: 'https://www.goldacabs.co.il/en/price-list',
        locale: 'en_US',
        type: 'website',
        images: [{ url: 'https://www.goldacabs.co.il/og-image.jpg?v=2', width: 1200, height: 630, alt: 'Ben Gurion Airport Taxi Rates 2026 - GoldaCabs' }]
    }
};

const PRICE_LIST_FAQS_EN = [
    {
        q: 'Do the listed rates include night or Shabbat tariffs?',
        a: 'Prices shown are transparent daytime baseline estimates (Tariff A) from each city center for a standard sedan (up to 4 passengers). Night hours (21:00–06:00), weekends, and Shabbat/holidays follow standard official Tariff B / C rates.'
    },
    {
        q: 'Is there an extra fee per suitcase?',
        a: 'No. We never charge a hidden per-suitcase fee. Vehicle size (standard sedan, minivan, or minibus) is matched in advance to your passenger and luggage count.'
    },
    {
        q: 'How much is a large taxi or minivan to Ben Gurion Airport?',
        a: 'A spacious minivan (5–7 passengers, up to 8 suitcases) uses a transparent 1.4x factor on the standard fare. For minibuses (8–20 passengers), message us on WhatsApp for an instant quote.'
    },
    {
        q: 'What payment methods do you accept?',
        a: 'You can pay conveniently directly with your driver using Cash (ILS), Bit, or Paybox.'
    }
];

export default function PriceListPageEn() {
    const businessSchema = getBusinessSchema();
    const faqSchema = getFAQSchema(PRICE_LIST_FAQS_EN);

    return (
        <main className="min-h-screen bg-dark-bg text-white pt-24 pb-16" dir="ltr">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            <div className="container mx-auto px-4 max-w-6xl space-y-10 text-left">
                <div className="text-center space-y-4 max-w-3xl mx-auto">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs sm:text-sm font-bold">
                        2026 Transparent Rates
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
                        Ben Gurion Airport <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-[#F4E085] to-gold">Taxi Rates</span>
                    </h1>
                    <p className="text-gray-300 text-sm sm:text-lg leading-relaxed">
                        Search your city below to view starting fares, travel times, and book directly with an English-speaking driver on WhatsApp 24/7.
                    </p>
                </div>

                <CityPriceDirectory lang="en" />

                <section className="bg-gradient-to-br from-surface/90 to-dark-bg border border-gold/20 rounded-3xl p-6 sm:p-8 space-y-6">
                    <div className="flex items-center gap-3">
                        <Info className="w-6 h-6 text-gold shrink-0" />
                        <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                            How Our Pricing Works
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4 text-sm">
                        <div className="bg-black/35 border border-white/10 rounded-2xl p-4 space-y-1.5">
                            <div className="flex items-center gap-2 text-gold font-bold">
                                <Clock className="w-4 h-4" />
                                <span>Clear Official Tariffs</span>
                            </div>
                            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                                Tariff A (day), Tariff B (night 21:00–06:00 & weekend), and Tariff C (Shabbat/holiday peak) — confirmed upfront before departure.
                            </p>
                        </div>

                        <div className="bg-black/35 border border-white/10 rounded-2xl p-4 space-y-1.5">
                            <div className="flex items-center gap-2 text-gold font-bold">
                                <ShieldCheck className="w-4 h-4" />
                                <span>Zero Hidden Luggage Fees</span>
                            </div>
                            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                                No per-bag surcharges. Fare is based purely on distance, time of day, and vehicle class suited for your group.
                            </p>
                        </div>

                        <div className="bg-black/35 border border-white/10 rounded-2xl p-4 space-y-1.5">
                            <div className="flex items-center gap-2 text-gold font-bold">
                                <CreditCard className="w-4 h-4" />
                                <span>Flexible Payment</span>
                            </div>
                            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                                Cash, Bit, or Paybox directly to your driver. Optional baby seat (+₪40) and Highway 6 toll available upon request.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <Link
                            href="/en/large-taxi"
                            className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-gold/30 text-gold font-bold px-5 py-3.5 rounded-2xl text-sm transition-all"
                        >
                            <Users className="w-4 h-4" />
                            <span>Large Taxis & Minibuses (6–20 Seats)</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <AnalyticsLink
                            href={buildWhatsAppUrl("Hi GoldaCabs, I'd like an exact quote for a taxi to/from Ben Gurion Airport")}
                            eventName="whatsapp_click"
                            eventParams={{ cta_location: 'price_list_bottom', page_language: 'en' }}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold px-6 py-3.5 rounded-2xl text-sm transition-all shadow-[0_0_20px_rgba(37,211,102,0.25)]"
                        >
                            <WhatsAppIcon className="w-5 h-5" />
                            <span>Get Exact Quote on WhatsApp</span>
                        </AnalyticsLink>
                    </div>
                </section>

                <section className="max-w-4xl mx-auto space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-6">
                        Frequently Asked Questions
                    </h2>
                    {PRICE_LIST_FAQS_EN.map((faq, idx) => (
                        <details key={idx} className="group bg-surface/60 border border-white/10 rounded-2xl">
                            <summary className="flex justify-between items-center font-bold cursor-pointer list-none p-4 sm:p-5 text-white group-hover:text-gold transition-colors text-sm sm:text-base gap-4">
                                <span>{faq.q}</span>
                                <span className="transition group-open:rotate-180 shrink-0 text-gold">
                                    <svg fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="20"><path d="M6 9l6 6 6-6"></path></svg>
                                </span>
                            </summary>
                            <div className="text-gray-300 px-4 sm:px-5 pb-4 sm:pb-5 leading-relaxed text-xs sm:text-sm border-t border-white/5 pt-3">
                                {faq.a}
                            </div>
                        </details>
                    ))}
                </section>
            </div>
        </main>
    );
}
