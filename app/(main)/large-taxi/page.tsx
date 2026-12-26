import type { Metadata } from 'next';
import Link from 'next/link';
import { Users, Briefcase, Baby, ShieldCheck, CheckCircle2, ArrowLeft } from 'lucide-react';
import Hero from '@/components/Hero';
import AnalyticsLink from '@/components/AnalyticsLink';
import WhatsAppIcon, { buildWhatsAppUrl } from '@/components/WhatsAppIcon';
import { CITIES } from '@/lib/cities';
import { SITE_CONFIG } from '@/lib/site-config';
import { getFAQSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'מונית גדולה לנתב"ג (6 עד 20 מקומות) | ואן ומיניבוס VIP למשפחות | מוניות גולדה',
    description: 'הזמנת מונית גדולה לנתב"ג למשפחות וקבוצות: רכבי ואן (5–7 מקומות) ומיניבוסים (8–20 מקומות) עם תא מטען ענק למזוודות וכיסאות בטיחות לילדים. זמינות 24/7 בוואטסאפ.',
    keywords: [
        'מונית גדולה לנתב"ג',
        'מונית 6 מקומות לנתב"ג',
        'מונית 7 מקומות לנתב"ג',
        'מיניבוס לנתב"ג',
        'הסעה גדולה לשדה התעופה',
        'מונית למשפחה עם מזוודות'
    ],
    alternates: {
        canonical: 'https://www.goldacabs.co.il/large-taxi',
    },
    openGraph: {
        title: 'מונית גדולה ומיניבוס לנתב"ג (6–20 מקומות) | מוניות גולדה VIP',
        description: 'פתרון מושלם למשפחות וקבוצות עם הרבה מזוודות. רכבי ואן ומיניבוס מרווחים, כיסאות תינוק והזמנה ישירה בוואטסאפ 24/7.',
        url: 'https://www.goldacabs.co.il/large-taxi',
        locale: 'he_IL',
        type: 'website',
        images: [
            {
                url: 'https://www.goldacabs.co.il/og-image.jpg?v=2',
                width: 1200,
                height: 630,
                alt: 'מונית גדולה ומיניבוס לנתב"ג - מוניות גולדה VIP',
            }
        ]
    }
};

const VEHICLE_TIERS = [
    {
        id: 'van',
        title: 'מונית גדולה / ואן',
        capacity: '5–7 נוסעים',
        luggage: 'עד 8 מזוודות גדולות',
        desc: 'הבחירה המושלמת למשפחה עם ילדים, עגלות ומזוודות שרוצה להגיע ביחד ובנוחות מקסימלית ישר לטרמינל.',
        features: ['תא מטען ענק לעגלות וציוד', 'מושלם ל-2 זוגות + מזוודות', 'מיזוג אחורי מפוצל ומרווח רגליים'],
        waMessage: 'היי מוניות גולדה, אשמח להצעת מחיר למונית גדולה / ואן (5–7 נוסעים) לנתב״ג',
        highlight: true
    },
    {
        id: 'minibus-11',
        title: 'מיניבוס VIP',
        capacity: '8–11 נוסעים',
        luggage: 'עד 12 מזוודות גדולות',
        desc: 'אידיאלי לשתי משפחות שטסות יחד, צוותי הייטק וחברות, או קבוצת חברים עם ציוד רב.',
        features: ['חיסכון משמעותי לעומת 2–3 מוניות', 'איסוף מנקודה אחת או יותר בתיאום', 'נהג מנוסה ואמין 24/7'],
        waMessage: 'היי מוניות גולדה, אשמח להצעת מחיר למיניבוס VIP (8–11 נוסעים) לנתב״ג',
        highlight: false
    },
    {
        id: 'minibus-20',
        title: 'מיניבוס קבוצות',
        capacity: '12–20 נוסעים',
        luggage: 'תא מטען ענק לקבוצות',
        desc: 'פתרון הסעה ייעודי לקבוצות גדולות, משלחות, נסיעות עסקיות, תיירים ואירועים משפחתיים.',
        features: ['רכב חדיש, נקי וממוזג', 'איסוף והורדה ישירות לטרמינל 3 / 1', 'שירות VIP גם לנחיתות בנתב״ג'],
        waMessage: 'היי מוניות גולדה, אשמח להצעת מחיר למיניבוס קבוצות (12–20 נוסעים) לנתב״ג',
        highlight: false
    }
];

const LARGE_TAXI_FAQS = [
    {
        q: 'האם מונית גדולה משתלמת יותר משתי מוניות רגילות?',
        a: 'בהחלט. במונית גדולה (ואן ל-5–7 נוסעים) המקדם הוא 1.4 בלבד ממחיר מונית רגילה — זול משמעותית מהזמנת שתי מוניות נפרדות, וכל המשפחה או הקבוצה נוסעת יחד בנוחות מלאה.'
    },
    {
        q: 'כמה מזוודות נכנסות במונית גדולה לנתב"ג?',
        a: 'רכבי הוואן שלנו מכילים בנוחות עד 8 מזוודות גדולות (כולל טרולי ועגלת תינוק בתיאום מראש). במיניבוסים של 11–20 נוסעים קיים תא מטען גדול המותאם לקבוצות עם כבודה מלאה.'
    },
    {
        q: 'האם אפשר להזמין כיסא תינוק או בוסטר מראש?',
        a: 'כן! ציינו זאת בהודעת הוואטסאפ או במחשבון בעת ההזמנה ואנו נגיע מצוידים מראש בכיסא בטיחות תקני בתוספת שקופה של 40₪.'
    },
    {
        q: 'האם יש זמינות לאיסוף מנחיתה בנתב"ג עם רכב גדול?',
        a: 'כן. אנו עוקבים אחרי מספר הטיסה שלכם בזמן אמת וממתינים לכם בטרמינל 3 (קומה 2, שער 23) או טרמינל 1 עם רכב מרווח לכל המשפחה והמזוודות.'
    }
];

const POPULAR_CITIES = ['tel-aviv', 'jerusalem', 'raanana', 'netanya', 'herzliya', 'kfar-saba', 'haifa', 'rishon-lezion'];

export default function LargeTaxiPage() {
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Large Taxi & Minibus Airport Transfer',
        'provider': { '@id': SITE_CONFIG.businessId },
        'areaServed': { '@type': 'Country', 'name': 'Israel' },
        'name': 'מונית גדולה ומיניבוס לנתב"ג (6 עד 20 מקומות)',
        'description': 'שירות מוניות גדולות, רכבי ואן ומיניבוסים לנתב"ג ומנתב"ג למשפחות וקבוצות עם כבודה מרובה.'
    };
    const faqSchema = getFAQSchema(LARGE_TAXI_FAQS);

    return (
        <main className="min-h-screen bg-dark-bg text-white" dir="rtl">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            {/* Hero with Calculator pre-configured for 6 passengers & 6 suitcases */}
            <Hero
                lang="he"
                isSubPage={true}
                customTitle="מונית גדולה ומיניבוס לנתב״ג"
                customSubtitle="רכבי ואן ומיניבוס מרווחים ל-5 עד 20 נוסעים עם תא מטען ענק למזוודות • כיסאות בטיחות לילדים • הזמנה מהירה בוואטסאפ 24/7"
                defaultPassengers={6}
                defaultLuggage={6}
            />

            {/* Vehicle Tiers */}
            <section className="py-14 md:py-20 bg-white/[0.02] border-y border-white/5">
                <div className="container mx-auto px-4 max-w-6xl space-y-10">
                    <div className="text-center space-y-2 max-w-2xl mx-auto">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-bold">
                            צי הרכבים הגדולים שלנו
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-extrabold">בחרו את הרכב המתאים למשפחה או לקבוצה</h2>
                        <p className="text-gray-400 text-sm sm:text-base">
                            לחיצה אחת שולחת אלינו הודעה מוכנה עם סוג הרכב — מענה מיידי בוואטסאפ 24/7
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
                                                הכי פופולרי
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
                                    eventParams={{
                                        cta_location: 'large_taxi_tier',
                                        vehicle_tier: tier.id,
                                        page_language: 'he'
                                    }}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold py-3.5 px-4 rounded-2xl text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-[0_0_20px_rgba(37,211,102,0.2)]"
                                >
                                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                                    <span>הצעת מחיר ל{tier.title}</span>
                                </AnalyticsLink>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Family Benefits */}
            <section className="py-14 md:py-20">
                <div className="container mx-auto px-4 max-w-5xl space-y-10">
                    <div className="grid sm:grid-cols-3 gap-4">
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2">
                            <Baby className="w-7 h-7 text-gold" />
                            <h3 className="font-bold text-lg">כיסאות בטיחות ובוסטרים</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                אין צורך לסחוב כיסא בטיחות לשדה — מתאמים מראש ואנחנו מגיעים מצוידים.
                            </p>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2">
                            <Users className="w-7 h-7 text-gold" />
                            <h3 className="font-bold text-lg">איסוף מדלת הבית</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                בלי להיסחב עם ילדים ו-6 מזוודות לרכבת או להזמין 2 מוניות נפרדות. כולם יוצאים ומגיעים יחד.
                            </p>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2">
                            <ShieldCheck className="w-7 h-7 text-gold" />
                            <h3 className="font-bold text-lg">דיוק וביטוח מלא</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                נהגים מקצועיים, רכבים מורשים, מעקב טיסות בזמן אמת ושירות אמין 24/7 כולל שבת וחג.
                            </p>
                        </div>
                    </div>

                    {/* Popular Cities Quick Links */}
                    <div className="bg-surface/50 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
                        <div className="text-center space-y-1">
                            <h2 className="text-xl sm:text-2xl font-extrabold text-gold">
                                מוניות גדולות מכל הערים המרכזיות
                            </h2>
                            <p className="text-xs sm:text-sm text-gray-400">
                                לחצו על העיר למחשבון מחיר מדויק (בחרו 5+ נוסעים לחישוב ואן / מיניבוס)
                            </p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {POPULAR_CITIES.map((key) => {
                                const city = CITIES[key];
                                if (!city) return null;
                                return (
                                    <Link
                                        key={key}
                                        href={`/taxi-${key}`}
                                        className="bg-black/35 hover:bg-gold/10 border border-white/10 hover:border-gold/40 rounded-xl p-3 text-center text-xs sm:text-sm font-semibold text-gray-200 hover:text-gold transition-all"
                                    >
                                        מונית גדולה מ{city.he.name}
                                    </Link>
                                );
                            })}
                        </div>

                        <div className="text-center pt-2">
                            <Link
                                href="/price-list"
                                className="inline-flex items-center gap-2 text-gold text-sm font-bold hover:underline"
                            >
                                <span>למחירון המלא לכל היישובים</span>
                                <ArrowLeft className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* FAQs */}
                    <div className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-6">
                            שאלות נפוצות על מוניות גדולות לנתב״ג
                        </h2>
                        {LARGE_TAXI_FAQS.map((faq, idx) => (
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
                    </div>
                </div>
            </section>
        </main>
    );
}
