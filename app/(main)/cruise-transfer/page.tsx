import type { Metadata } from 'next';
import Link from 'next/link';
import { Ship, Users, Briefcase, CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';
import Hero from '@/components/Hero';
import Testimonials from '@/components/Testimonials';
import AnalyticsLink from '@/components/AnalyticsLink';
import WhatsAppIcon, { buildWhatsAppUrl } from '@/components/WhatsAppIcon';
import { SITE_CONFIG } from '@/lib/site-config';
import { getFAQSchema, getBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'מונית לנמל חיפה ולנמל אשדוד (הפלגות וקרוזים) | מוניות גולדה VIP',
    description: 'הסעות ומוניות VIP לנמל חיפה (מנו ספנות, MSC, Royal Caribbean) ולנמל אשדוד מכל הארץ ומנתב"ג. רכבים גדולים למשפחות ומזוודות ענק — שריון הלוך-חזור בוואטסאפ.',
    keywords: [
        'מונית לנמל חיפה',
        'הסעה לנמל חיפה קרוז',
        'מונית לנמל אשדוד',
        'מונית להפלגה מנו ספנות',
        'הסעה להפלגה בחיפה'
    ],
    alternates: {
        canonical: 'https://www.goldacabs.co.il/cruise-transfer',
    },
    openGraph: {
        title: 'מונית והסעות לנמל חיפה ולנמל אשדוד (קרוזים והפלגות) | מוניות גולדה',
        description: 'נוסעים להפלגה עם מזוודות ענק? הנהג מוריד אתכם ממש בפתח טרמינל הנוסעים בנמל ומחכה לכם גם בחזרה.',
        url: 'https://www.goldacabs.co.il/cruise-transfer',
        locale: 'he_IL',
        type: 'website',
        images: [{ url: 'https://www.goldacabs.co.il/og-image.jpg?v=2', width: 1200, height: 630, alt: 'מונית לנמל חיפה ואשדוד - מוניות גולדה' }]
    }
};

const CRUISE_FAQS = [
    {
        q: 'איפה בדיוק המונית מורידה ואוספת בנמל חיפה / אשדוד?',
        a: 'אנו מורידים אתכם קרוב ככל האפשר לטרמינל הנוסעים והעלייה לאונייה (שער הנוסעים), ומתאמים מראש נקודת איסוף נוחה בירידה מהאונייה בסוף ההפלגה.'
    },
    {
        q: 'האם ניתן להזמין מונית גדולה לכל המשפחה להפלגה?',
        a: 'בוודאי! רכבי הוואן (5–7 נוסעים) והמיניבוסים (8–20 נוסעים) שלנו מושלמים להפלגות עם מזוודות גדולות, בלי להיסחב ברכבת ובלי לשלם על חניה יקרה בנמל.'
    },
    {
        q: 'אפשר לשריין גם את הנסיעה חזור מהנמל הביתה?',
        a: 'כן! שריון הלוך-חזור מראש מעניק לכם שקט נפשי מלא והטבת הלוך-חזור VIP. פשוט שולחים את תאריכי ההפלגה והחזרה בוואטסאפ.'
    }
];

export default function CruiseTransferPage() {
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Cruise Port Transfer (Haifa & Ashdod)',
        'provider': { '@id': SITE_CONFIG.businessId },
        'areaServed': [
            { '@type': 'Place', 'name': 'Haifa Port Cruise Terminal' },
            { '@type': 'Place', 'name': 'Ashdod Port Cruise Terminal' }
        ],
        'name': 'מונית והסעות לנמל חיפה ולנמל אשדוד (קרוזים והפלגות)',
        'description': 'שירות הסעות VIP לנמלי הקרוזים בחיפה ואשדוד מכל חלקי הארץ ומנתב"ג.'
    };
    const faqSchema = getFAQSchema(CRUISE_FAQS);
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'דף הבית', url: 'https://www.goldacabs.co.il' },
        { name: 'הסעות לנמלי קרוזים (חיפה ואשדוד)', url: 'https://www.goldacabs.co.il/cruise-transfer' }
    ]);

    return (
        <main className="min-h-screen bg-dark-bg text-white" dir="rtl">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            <Hero
                lang="he"
                isSubPage={true}
                customTitle="מונית לנמל חיפה ואשדוד"
                customSubtitle="הסעות VIP להפלגות וקרוזים מדלת הבית ישירות לטרמינל הנוסעים בנמל • רכבים גדולים למזוודות ענק • הטבת הלוך-חזור בוואטסאפ"
                defaultPassengers={4}
                defaultLuggage={4}
            />

            <section className="py-14 md:py-20 bg-white/[0.02] border-y border-white/5">
                <div className="container mx-auto px-4 max-w-5xl space-y-10">
                    {/* Two Main Port Cards */}
                    <div className="grid md:grid-cols-2 gap-5">
                        <div className="bg-gradient-to-b from-gold/10 to-surface border border-gold/30 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
                            <div className="space-y-3">
                                <div className="w-12 h-12 rounded-2xl bg-gold/20 flex items-center justify-center text-gold">
                                    <Ship className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-extrabold text-white">נמל חיפה (טרמינל הנוסעים)</h2>
                                <p className="text-gray-300 text-sm leading-relaxed">
                                    הסעות פרטיות מהמרכז, השרון, ירושלים ונתב״ג ישירות להפלגות מנו ספנות, MSC, Royal Caribbean ועוד — ללא החלפות רכבת עם מזוודות.
                                </p>
                            </div>
                            <AnalyticsLink
                                href={buildWhatsAppUrl('היי מוניות גולדה, אשמח להצעת מחיר למונית לנמל חיפה (קרוז / הפלגה)')}
                                eventName="whatsapp_click"
                                eventParams={{ cta_location: 'cruise_haifa_card', page_language: 'he' }}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold py-3.5 px-5 rounded-2xl text-sm flex items-center justify-center gap-2"
                            >
                                <WhatsAppIcon className="w-5 h-5" />
                                <span>הצעת מחיר לנמל חיפה בוואטסאפ</span>
                            </AnalyticsLink>
                        </div>

                        <div className="bg-surface/80 border border-white/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
                            <div className="space-y-3">
                                <div className="w-12 h-12 rounded-2xl bg-gold/15 flex items-center justify-center text-gold">
                                    <Ship className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-extrabold text-white">נמל אשדוד (קרוזים והפלגות)</h2>
                                <p className="text-gray-300 text-sm leading-relaxed">
                                    איסוף מדויק מפתח הבית מכל ערי המרכז, הדרום והשפלה ישירות לכניסת הנוסעים בנמל אשדוד, כולל שריון מראש ליום החזרה מהים.
                                </p>
                            </div>
                            <AnalyticsLink
                                href={buildWhatsAppUrl('היי מוניות גולדה, אשמח להצעת מחיר למונית לנמל אשדוד (קרוז / הפלגה)')}
                                eventName="whatsapp_click"
                                eventParams={{ cta_location: 'cruise_ashdod_card', page_language: 'he' }}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold py-3.5 px-5 rounded-2xl text-sm flex items-center justify-center gap-2"
                            >
                                <WhatsAppIcon className="w-5 h-5" />
                                <span>הצעת מחיר לנמל אשדוד בוואטסאפ</span>
                            </AnalyticsLink>
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-1.5">
                            <Briefcase className="w-6 h-6 text-gold" />
                            <h3 className="font-bold">תא מטען ענק</h3>
                            <p className="text-gray-400 text-xs sm:text-sm">מותאם למזוודות גדולות וציוד הפלגה מלא לכל המשפחה.</p>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-1.5">
                            <Users className="w-6 h-6 text-gold" />
                            <h3 className="font-bold">עד 20 נוסעים</h3>
                            <p className="text-gray-400 text-xs sm:text-sm">מוניות ספיישל, רכבי ואן ומיניבוסים למשפחות וקבוצות חברים.</p>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-1.5">
                            <ShieldCheck className="w-6 h-6 text-gold" />
                            <h3 className="font-bold">הלוך + חזור בראש שקט</h3>
                            <p className="text-gray-400 text-xs sm:text-sm">אפשר לשריין מראש גם את האיסוף בירידה מהאונייה בהטבת VIP.</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-5">
                        <Link href="/large-taxi" className="inline-flex items-center gap-1.5 text-sm font-bold text-gold hover:underline">
                            <span>לרכבים גדולים ומיניבוסים</span>
                            <ArrowLeft className="w-4 h-4" />
                        </Link>
                        <Link href="/price-list" className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-300 hover:text-gold">
                            <span>מחירון מוניות לנתב״ג</span>
                            <ArrowLeft className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-6">שאלות נפוצות — הסעות לנמלי הפלגות</h2>
                        {CRUISE_FAQS.map((faq, idx) => (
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

            <Testimonials lang="he" />
        </main>
    );
}
