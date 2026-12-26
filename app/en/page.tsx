import Link from 'next/link';
import type { Metadata } from 'next';
import {
    Plane, MapPin, CheckCircle2, ListChecks,
    ArrowLeftRight, CreditCard, ShieldCheck, ArrowRight, Clock
} from 'lucide-react';
import Hero from '@/components/Hero';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import AnalyticsLink from '@/components/AnalyticsLink';
import WhatsAppIcon, { buildWhatsAppUrl } from '@/components/WhatsAppIcon';
import { dictionary } from '@/lib/dictionary';
import { CITIES } from '@/lib/cities';
import { getBusinessSchema, getFAQSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'GoldaCabs | Premium Airport Taxi to Ben Gurion (TLV) 24/7',
    description: 'Book a VIP taxi to Ben Gurion Airport with GoldaCabs. Online fare calculator, instant WhatsApp booking, luxury vehicles, fixed prices, and English-speaking drivers.',
    keywords: ['taxi to ben gurion', 'tlv taxi', 'airport transfer israel', 'golda cabs', 'tel aviv taxi', 'taxi booking israel'],
    openGraph: {
        title: 'GoldaCabs VIP Ben Gurion Airport | 24/7 Premium Transfers',
        description: 'Instant online fare calculator and direct WhatsApp booking. Executive fleet, private chauffeur, door-to-door pickup and transparent fixed pricing.',
        url: 'https://www.goldacabs.co.il/en',
        siteName: 'GoldaCabs VIP',
        locale: 'en_US',
        type: 'website',
        images: [
            {
                url: 'https://www.goldacabs.co.il/og-image.jpg?v=2',
                secureUrl: 'https://www.goldacabs.co.il/og-image.jpg?v=2',
                width: 1200,
                height: 630,
                type: 'image/jpeg',
                alt: 'GoldaCabs VIP | Premium Airport Taxi to Ben Gurion (TLV)',
            },
            {
                url: 'https://www.goldacabs.co.il/og-image.png?v=2',
                secureUrl: 'https://www.goldacabs.co.il/og-image.png?v=2',
                width: 800,
                height: 800,
                type: 'image/png',
                alt: 'GoldaCabs VIP',
            }
        ]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'GoldaCabs VIP Ben Gurion Airport | 24/7 Premium Transfers',
        description: 'Instant online fare calculator and direct WhatsApp booking. Executive fleet, private chauffeur, and transparent fixed pricing.',
        images: ['https://www.goldacabs.co.il/og-image.jpg?v=2'],
    },
    alternates: {
        canonical: 'https://www.goldacabs.co.il/en',
        languages: {
            'he-IL': 'https://www.goldacabs.co.il',
            'en-IL': 'https://www.goldacabs.co.il/en',
            'en': 'https://www.goldacabs.co.il/en',
        },
    }
};

const POPULAR_CITY_KEYS = [
    'tel-aviv', 'jerusalem', 'haifa', 'netanya',
    'herzliya', 'raanana', 'rishon-lezion', 'petah-tikva',
    'modiin', 'ashdod', 'rehovot', 'kfar-saba'
];

export default function HomeEn() {
    const jsonLd = getBusinessSchema();
    const faqJsonLd = getFAQSchema(dictionary.en.faq.questions);

    const arrivalWhatsappUrl = buildWhatsAppUrl(
        "Hi GoldaCabs, I'd like to schedule an arrival pickup from Ben Gurion Airport"
    );
    const groupWhatsappUrl = buildWhatsAppUrl(
        "Hi GoldaCabs, I'd like a quote for a large taxi / minivan to Ben Gurion Airport"
    );

    return (
        <main className="min-h-screen bg-dark-bg text-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />

            <Hero lang="en" />

            {/* Popular Routes & Quick Pricing */}
            <section className="py-14 md:py-20 bg-white/[0.02] border-y border-white/5">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-8 md:mb-12 space-y-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-bold">
                            2026 Quick Rates
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
                            Popular Ben Gurion Airport Routes
                        </h2>
                        <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
                            Choose your city to see route details, travel time, and book instantly via WhatsApp
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                        {POPULAR_CITY_KEYS.map((key) => {
                            const city = CITIES[key];
                            if (!city) return null;
                            return (
                                <Link
                                    key={key}
                                    href={`/en/taxi-${key}`}
                                    className="group bg-surface/70 hover:bg-surface border border-white/10 hover:border-gold/40 rounded-2xl p-4 transition-all flex flex-col justify-between gap-3 text-left"
                                >
                                    <div>
                                        <h3 className="font-bold text-white group-hover:text-gold transition-colors text-base sm:text-lg">
                                            {city.en.name}
                                        </h3>
                                        <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                                            <Clock className="w-3 h-3 text-gold/70 shrink-0" />
                                            <span>~{city.en.duration}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                                        <span className="text-xs sm:text-sm font-extrabold text-gold bg-gold/10 border border-gold/20 px-2.5 py-1 rounded-lg font-mono">
                                            From ₪{city.en.price}
                                        </span>
                                        <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-gold group-hover:translate-x-0.5 transition-all" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
                        <Link
                            href="/en/taxi-tel-aviv"
                            className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-[#050505] font-extrabold px-6 py-3.5 rounded-2xl text-sm sm:text-base transition-all"
                        >
                            <span>Tel Aviv to TLV Details</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <AnalyticsLink
                            href={groupWhatsappUrl}
                            eventName="whatsapp_click"
                            eventParams={{ cta_location: 'popular_routes_group', page_language: 'en' }}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#25D366] font-bold px-6 py-3.5 rounded-2xl text-sm sm:text-base transition-all"
                        >
                            <WhatsAppIcon className="w-4 h-4 shrink-0" />
                            <span>Group / Large Van Quote</span>
                        </AnalyticsLink>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-14 md:py-24 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1/3 h-full bg-gold/5 blur-[120px] -z-10" />
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-10 md:mb-16">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold via-white to-gold inline-block">
                            Why GoldaCabs?
                        </h2>
                        <p className="text-gray-400 mt-3 max-w-2xl mx-auto text-sm sm:text-lg">
                            Premier taxi service in Israel for airport transfers and nationwide travel.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                        {[
                            { icon: <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" />, title: 'Premium Safety', desc: 'Modern, well-maintained vehicles for every journey.' },
                            { icon: <ArrowLeftRight className="w-6 h-6 sm:w-7 sm:h-7" />, title: 'Transparent Fares', desc: 'Clear upfront pricing with no hidden fees or surprises.' },
                            { icon: <CreditCard className="w-6 h-6 sm:w-7 sm:h-7" />, title: 'Flexible Payment', desc: 'Cash, Bit, Paybox — whatever works best for you.' },
                            { icon: <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7" />, title: 'Flight Monitoring', desc: 'We track your flight live so we are there when you land.' },
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white/5 border border-white/10 p-5 sm:p-7 rounded-2xl sm:rounded-3xl hover:border-gold/30 transition-all text-center group">
                                <div className="bg-gold/10 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 text-gold group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <h3 className="text-base sm:text-lg font-bold mb-1.5 sm:mb-2">{item.title}</h3>
                                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Airport Pickup Guide + 3-Step VIP Arrival Card */}
            <section className="py-14 md:py-24 bg-white/[0.03] border-y border-white/10">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                        <div className="space-y-6 text-left">
                            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 text-gold px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
                                <MapPin className="w-4 h-4" />
                                Airport Pickup Guide
                            </div>
                            <h2 className="text-2xl sm:text-4xl font-extrabold">Where to meet at TLV?</h2>
                            <p className="text-gray-300 text-sm sm:text-lg leading-relaxed">
                                We know how important it is to find your driver quickly after a long flight.
                                Here is exactly where we will be waiting for you at Ben Gurion Airport.
                            </p>

                            <div className="space-y-4">
                                <div className="flex gap-4 items-start bg-black/30 border border-white/10 p-4 rounded-2xl">
                                    <div className="w-10 h-10 bg-gold/20 border border-gold/30 rounded-xl flex items-center justify-center shrink-0 text-gold font-extrabold">3</div>
                                    <div>
                                        <h4 className="text-base sm:text-lg font-bold mb-0.5">Terminal 3</h4>
                                        <p className="text-gray-400 text-xs sm:text-sm">Level 2 (the middle level), Gate 23. Your driver coordinates live on WhatsApp.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start bg-black/30 border border-white/10 p-4 rounded-2xl">
                                    <div className="w-10 h-10 bg-gold/20 border border-gold/30 rounded-xl flex items-center justify-center shrink-0 text-gold font-extrabold">1</div>
                                    <div>
                                        <h4 className="text-base sm:text-lg font-bold mb-0.5">Terminal 1</h4>
                                        <p className="text-gray-400 text-xs sm:text-sm">Right outside the terminal exit, in the designated parking area for pre-ordered taxis.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-[#141414] via-[#111111] to-[#0a0a0a] border border-gold/25 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-left relative overflow-hidden">
                            <div className="absolute -top-16 -right-16 w-48 h-48 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
                            <div className="flex items-center gap-3 relative z-10">
                                <div className="w-11 h-11 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                                    <Plane className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-extrabold text-white">How Arrival Pickup Works</h3>
                                    <p className="text-xs text-gray-400">3 simple steps from landing to your door</p>
                                </div>
                            </div>

                            <ol className="space-y-4 relative z-10">
                                {[
                                    { step: '1', title: 'Send your flight number on WhatsApp', desc: 'Share your flight number, destination, and passenger/luggage count.' },
                                    { step: '2', title: 'Live flight tracking included', desc: 'If your flight is delayed, we automatically adjust pickup with no extra fee.' },
                                    { step: '3', title: 'Direct pickup to your A/C vehicle', desc: 'Meet your driver at Gate 23 (Terminal 3) or Terminal 1 and head straight home.' }
                                ].map((item) => (
                                    <li key={item.step} className="flex items-start gap-3.5">
                                        <span className="w-7 h-7 rounded-full bg-gold text-[#050505] font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                                            {item.step}
                                        </span>
                                        <div>
                                            <p className="font-bold text-white text-sm sm:text-base">{item.title}</p>
                                            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>

                            <AnalyticsLink
                                href={arrivalWhatsappUrl}
                                eventName="whatsapp_click"
                                eventParams={{ cta_location: 'arrival_card', page_language: 'en' }}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative z-10 w-full bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold py-3.5 px-5 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,211,102,0.25)] transition-all active:scale-[0.99]"
                            >
                                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                                <span>Schedule Arrival Pickup on WhatsApp</span>
                            </AnalyticsLink>
                        </div>
                    </div>
                </div>
            </section>

            {/* Traveler's Checklist */}
            <section className="py-14 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto bg-gradient-to-br from-surface to-dark-bg border border-gold/20 rounded-3xl sm:rounded-[36px] p-6 sm:p-10 relative overflow-hidden text-left">
                        <div className="relative z-10">
                            <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 sm:mb-8 flex items-center gap-3">
                                <ListChecks className="text-gold w-7 h-7 sm:w-9 sm:h-9 shrink-0" />
                                <span>Traveler&apos;s Checklist</span>
                            </h2>

                            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-4 text-sm sm:text-base">
                                {[
                                    'Passport (valid for at least 6 months)',
                                    'Travel insurance documents',
                                    'Pre-book GoldaCabs (zero last-minute stress)',
                                    'Check your terminal (1 or 3)',
                                    'Online check-in to save time',
                                    'Weigh your luggage at home',
                                    'Power bank and adapters',
                                    'Photos of important documents on your phone',
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3 text-gray-200">
                                        <div className="w-5 h-5 border border-gold/50 rounded flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
                                        </div>
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 bg-gold/10 border border-gold/30 p-4 sm:p-5 rounded-2xl">
                                <p className="text-xs sm:text-sm text-gold font-medium leading-relaxed">
                                    💡 Golda&apos;s Tip: We recommend booking your ride at least 12–24 hours in advance to guarantee driver availability and a relaxed trip to TLV.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Testimonials lang="en" />
            <FAQ lang="en" />
        </main>
    );
}
