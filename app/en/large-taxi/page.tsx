import type { Metadata } from 'next';
import Link from 'next/link';
import { Users, Briefcase, Baby, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import Hero from '@/components/Hero';
import Testimonials from '@/components/Testimonials';
import AnalyticsLink from '@/components/AnalyticsLink';
import WhatsAppIcon, { buildWhatsAppUrl } from '@/components/WhatsAppIcon';
import { CITIES } from '@/lib/cities';
import { SITE_CONFIG } from '@/lib/site-config';
import { getFAQSchema, getBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'Large Taxi & Minivan to Ben Gurion Airport (6–20 Seats) | GoldaCabs',
    description: 'Book a spacious minivan (5–7 seats) or VIP minibus (8–20 seats) to or from Ben Gurion Airport (TLV). Large luggage capacity, baby seats & English-speaking drivers 24/7.',
    keywords: [
        'minivan to ben gurion airport',
        'large taxi tel aviv airport',
        'group transfer israel airport',
        'minibus ben gurion',
        '7 seater taxi israel'
    ],
    alternates: {
        canonical: 'https://www.goldacabs.co.il/en/large-taxi',
        languages: {
            'he-IL': 'https://www.goldacabs.co.il/large-taxi',
            'en-IL': 'https://www.goldacabs.co.il/en/large-taxi',
        }
    },
    openGraph: {
        title: 'Large Taxi & Minibus to Ben Gurion Airport (6–20 Seats) | GoldaCabs',
        description: 'Executive vans and minibuses for families, tourists, and corporate groups arriving or departing TLV Airport.',
        url: 'https://www.goldacabs.co.il/en/large-taxi',
        locale: 'en_US',
        type: 'website',
        images: [{ url: 'https://www.goldacabs.co.il/og-image.jpg?v=2', width: 1200, height: 630, alt: 'Large Taxi & Minivan to Ben Gurion Airport - GoldaCabs' }]
    }
};

const VEHICLE_TIERS = [
    {
        id: 'van',
        title: 'Family Minivan',
        capacity: '5–7 Passengers',
        luggage: 'Up to 8 large suitcases',
        desc: 'Ideal for families traveling with children, strollers, and extra luggage who want to ride together directly to the terminal.',
        features: ['Large trunk for strollers & bags', 'Perfect for 2 couples + luggage', 'Rear A/C and spacious legroom'],
        waMessage: "Hi GoldaCabs, I'd like a quote for a Family Minivan (5–7 passengers) to/from Ben Gurion Airport",
        highlight: true
    },
    {
        id: 'minibus-11',
        title: 'VIP Minibus',
        capacity: '8–11 Passengers',
        luggage: 'Up to 12 large suitcases',
        desc: 'Great for two families traveling together, corporate teams, or friend groups arriving at TLV.',
        features: ['Cheaper than booking 2–3 sedans', 'Single or multi-stop pickup available', 'English-speaking driver 24/7'],
        waMessage: "Hi GoldaCabs, I'd like a quote for a VIP Minibus (8–11 passengers) to/from Ben Gurion Airport",
        highlight: false
    },
    {
        id: 'minibus-20',
        title: 'Group Minibus',
        capacity: '12–20 Passengers',
        luggage: 'Extra-large group cargo space',
        desc: 'Dedicated transfer solution for tour groups, delegations, events, and large families.',
        features: ['Modern, clean, climate-controlled fleet', 'Direct Terminal 3 / Terminal 1 drop-off', 'Flight tracking for arrivals included'],
        waMessage: "Hi GoldaCabs, I'd like a quote for a Group Minibus (12–20 passengers) to/from Ben Gurion Airport",
        highlight: false
    }
];

const LARGE_TAXI_FAQS_EN = [
    {
        q: 'Is a minivan cheaper than booking two standard taxis?',
        a: 'Yes. A 5–7 passenger minivan uses a transparent 1.4x factor on the standard fare — significantly more affordable than two separate taxis, and your whole group rides together.'
    },
    {
        q: 'Can you provide baby seats or boosters for kids?',
        a: 'Yes! Simply request a baby seat or booster in the calculator or on WhatsApp and we will arrive equipped (+₪40 per seat).'
    },
    {
        q: 'Do you track our flight for group arrivals at Ben Gurion Airport?',
        a: 'Absolutely. We monitor your flight in real time with no extra charge for delays and coordinate pickup live at Terminal 3 (Level 2, Gate 23) or Terminal 1.'
    }
];

const POPULAR_CITIES = ['tel-aviv', 'jerusalem', 'herzliya', 'raanana', 'netanya', 'haifa', 'modiin', 'kfar-saba'];

export default function LargeTaxiPageEn() {
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Large Taxi & Minibus Airport Transfer',
        'provider': { '@id': SITE_CONFIG.businessId },
        'areaServed': { '@type': 'Country', 'name': 'Israel' },
        'name': 'Large Taxi & Minivan to Ben Gurion Airport (6–20 Seats)',
        'description': 'Spacious minivans and minibuses to and from Ben Gurion Airport (TLV) for families and groups.'
    };
    const faqSchema = getFAQSchema(LARGE_TAXI_FAQS_EN);
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Home', url: 'https://www.goldacabs.co.il/en' },
        { name: 'Large Taxi & Minibus', url: 'https://www.goldacabs.co.il/en/large-taxi' }
    ]);

    return (
        <main className="min-h-screen bg-dark-bg text-white" dir="ltr">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            <Hero
                lang="en"
                isSubPage={true}
                customTitle="Large Taxi & Minivan to Ben Gurion"
                customSubtitle="Spacious vans & minibuses for 5 to 20 passengers with extra luggage capacity • Child seats available • Instant WhatsApp booking 24/7"
                defaultPassengers={6}
                defaultLuggage={6}
            />

            <section className="py-14 md:py-20 bg-white/[0.02] border-y border-white/5">
                <div className="container mx-auto px-4 max-w-6xl space-y-10 text-left">
                    <div className="text-center space-y-2 max-w-2xl mx-auto">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-bold">
                            Our Spacious Fleet
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-extrabold">Choose the Right Vehicle for Your Group</h2>
                        <p className="text-gray-400 text-sm sm:text-base">
                            One tap opens WhatsApp pre-filled with your vehicle class — instant reply 24/7
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
                        {VEHICLE_TIERS.map((tier) => (
                            <div
                                key={tier.id}
                                className={`rounded-3xl p-6 flex flex-col justify-between gap-6 border transition-all ${
                                    tier.highlight
                                        ? 'bg-gradient-to-b from-gold/10 to-surface border-gold/40 shadow-[0_0_30px_rgba(212,175,55,0.12)]'
                                        : 'bg-surface/70 border-white/10 hover:border-gold/30'
                                }`}
                            >
                                <div className="space-y-4">
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <h3 className="text-xl font-extrabold text-white">{tier.title}</h3>
                                            <p className="text-gold text-sm font-bold mt-0.5">{tier.capacity}</p>
                                        </div>
                                        {tier.highlight && (
                                            <span className="text-[11px] font-bold bg-gold text-[#050505] px-2.5 py-1 rounded-full shrink-0">
                                                Most Popular
                                            </span>
                                        )}
                                    </div>

                                    <div className="inline-flex items-center gap-2 text-xs text-gray-200 bg-black/40 border border-white/10 px-3 py-1.5 rounded-xl">
                                        <Briefcase className="w-4 h-4 text-gold shrink-0" />
                                        <span>{tier.luggage}</span>
                                    </div>

                                    <p className="text-gray-300 text-sm leading-relaxed">{tier.desc}</p>

                                    <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                                        {tier.features.map((feat, i) => (
                                            <li key={i} className="flex items-center gap-2">
                                                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <AnalyticsLink
                                    href={buildWhatsAppUrl(tier.waMessage)}
                                    eventName="whatsapp_click"
                                    eventParams={{ cta_location: 'large_taxi_tier', vehicle_tier: tier.id, page_language: 'en' }}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold py-3.5 px-4 rounded-2xl text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                                >
                                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                                    <span>Get Quote for {tier.title}</span>
                                </AnalyticsLink>
                            </div>
                        ))}
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2">
                            <Baby className="w-7 h-7 text-gold" />
                            <h3 className="font-bold text-lg">Baby Seats & Boosters</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Travel light — request certified child seats or boosters ahead of time (+₪40).
                            </p>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2">
                            <Users className="w-7 h-7 text-gold" />
                            <h3 className="font-bold text-lg">Door-to-Door Comfort</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Keep your whole family or team together without splitting into multiple taxis.
                            </p>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2">
                            <ShieldCheck className="w-7 h-7 text-gold" />
                            <h3 className="font-bold text-lg">24/7 Flight Tracking</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Free wait time on flight delays and English-speaking drivers every day of the week.
                            </p>
                        </div>
                    </div>

                    <div className="bg-surface/50 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-gold text-center">
                            Popular Cities for Group Airport Transfers
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {POPULAR_CITIES.map((key) => {
                                const city = CITIES[key];
                                if (!city) return null;
                                return (
                                    <Link
                                        key={key}
                                        href={`/en/taxi-${key}`}
                                        className="bg-black/35 hover:bg-gold/10 border border-white/10 hover:border-gold/40 rounded-xl p-3 text-center text-xs sm:text-sm font-semibold text-gray-200 hover:text-gold transition-all"
                                    >
                                        Minivan from {city.en.name}
                                    </Link>
                                );
                            })}
                        </div>
                        <div className="text-center pt-1">
                            <Link href="/en/price-list" className="inline-flex items-center gap-2 text-gold text-sm font-bold hover:underline">
                                <span>View Full 2026 Price List</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-6">Frequently Asked Questions</h2>
                        {LARGE_TAXI_FAQS_EN.map((faq, idx) => (
                            <details key={idx} className="group bg-surface/60 border border-white/10 rounded-2xl">
                                <summary className="flex justify-between items-center font-bold cursor-pointer list-none p-4 sm:p-5 text-white group-hover:text-gold transition-colors text-sm sm:text-base gap-4">
                                    <span>{faq.q}</span>
                                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                                </summary>
                                <div className="text-gray-300 px-4 sm:px-5 pb-4 sm:pb-5 leading-relaxed text-xs sm:text-sm border-t border-white/5 pt-3">
                                    {faq.a}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <Testimonials lang="en" />
        </main>
    );
}
