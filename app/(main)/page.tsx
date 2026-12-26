import Link from 'next/link';
import type { Metadata } from 'next';
import {
    Plane, MapPin, CheckCircle2, ListChecks,
    ArrowLeftRight, CreditCard, ShieldCheck, ArrowLeft, Clock, Users
} from 'lucide-react';
import Hero from '@/components/Hero';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import ParkingComparison from '@/components/ParkingComparison';
import AnalyticsLink from '@/components/AnalyticsLink';
import WhatsAppIcon, { buildWhatsAppUrl } from '@/components/WhatsAppIcon';
import { dictionary } from '@/lib/dictionary';
import { CITIES } from '@/lib/cities';
import { getBusinessSchema, getFAQSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'מוניות גולדה | מונית לנתב"ג 24/7 | הזמנה בוואטסאפ ומחשבון מחיר',
    description: 'הזמנת מונית לנתב"ג ומנתב"ג בקליק עם מוניות גולדה. מחשבון מחיר אונליין, הזמנה מהירה בוואטסאפ, רכבים חדישים ומוניות גדולות למשפחות 24/7.',
    keywords: ['מונית לנתב"ג', 'הזמנת מונית לנתב"ג', 'מוניות גולדה', 'מונית מנתב"ג', 'מונית גדולה לנתב"ג'],
    openGraph: {
        title: 'מוניות גולדה VIP לנתב"ג | שירות הסעות פרימיום 24/7',
        description: 'מחשבון מחיר אונליין והזמנה ישירה בוואטסאפ. נהג אישי, רכבים חדישים, איסוף מדלת הבית ומחיר שקוף ללא הפתעות.',
        url: 'https://www.goldacabs.co.il',
        siteName: 'מוניות גולדה',
        locale: 'he_IL',
        type: 'website',
        images: [
            {
                url: 'https://www.goldacabs.co.il/og-image.jpg?v=2',
                secureUrl: 'https://www.goldacabs.co.il/og-image.jpg?v=2',
                width: 1200,
                height: 630,
                type: 'image/jpeg',
                alt: 'מוניות גולדה VIP | שירות הסעות פרימיום לנתב"ג',
            },
            {
                url: 'https://www.goldacabs.co.il/og-image.png?v=2',
                secureUrl: 'https://www.goldacabs.co.il/og-image.png?v=2',
                width: 800,
                height: 800,
                type: 'image/png',
                alt: 'מוניות גולדה VIP',
            }
        ]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'מוניות גולדה VIP לנתב"ג | שירות הסעות פרימיום 24/7',
        description: 'מחשבון מחיר אונליין והזמנה ישירה בוואטסאפ. נהג אישי, רכבים חדישים ומחיר שקוף ללא הפתעות.',
        images: ['https://www.goldacabs.co.il/og-image.jpg?v=2'],
    },
    alternates: {
        canonical: 'https://www.goldacabs.co.il',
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

export default function Home() {
    const jsonLd = getBusinessSchema();
    const faqJsonLd = getFAQSchema(dictionary.he.faq.questions);

    const arrivalWhatsappUrl = buildWhatsAppUrl(
        'היי מוניות גולדה, אשמח לתאם איסוף מנחיתה בנתב״ג'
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

            <Hero lang="he" />

            {/* Popular Routes & Quick Pricing */}
            <section className="py-14 md:py-20 bg-white/[0.02] border-y border-white/5">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-8 md:mb-12 space-y-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-bold">
                            מחירון מהיר 2026
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
                            יעדים פופולריים לנתב״ג ומנתב״ג
                        </h2>
                        <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
                            בחרו עיר לצפייה בפרטי המסלול, זמן הנסיעה והזמנה מהירה בוואטסאפ
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                        {POPULAR_CITY_KEYS.map((key) => {
                            const city = CITIES[key];
                            if (!city) return null;
                            return (
                                <Link
                                    key={key}
                                    href={`/taxi-${key}`}
                                    className="group bg-surface/70 hover:bg-surface border border-white/10 hover:border-gold/40 rounded-2xl p-4 transition-all flex flex-col justify-between gap-3"
                                >
                                    <div>
                                        <h3 className="font-bold text-white group-hover:text-gold transition-colors text-base sm:text-lg">
                                            {city.he.name}
                                        </h3>
                                        <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                                            <Clock className="w-3 h-3 text-gold/70 shrink-0" />
                                            <span>כ-{city.he.duration}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                                        <span className="text-xs sm:text-sm font-extrabold text-gold bg-gold/10 border border-gold/20 px-2.5 py-1 rounded-lg font-mono">
                                            החל מ-₪{city.he.price}
                                        </span>
                                        <ArrowLeft className="w-4 h-4 text-gray-500 group-hover:text-gold group-hover:-translate-x-0.5 transition-all" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
                        <Link
                            href="/price-list"
                            className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-[#050505] font-extrabold px-6 py-3.5 rounded-2xl text-sm sm:text-base transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                        >
                            <span>למחירון המלא לכל היישובים</span>
                            <ArrowLeft className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/large-taxi"
                            className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold px-6 py-3.5 rounded-2xl text-sm sm:text-base transition-all"
                        >
                            <Users className="w-4 h-4 text-gold" />
                            <span>מוניות גדולות ומיניבוסים (6–20 מקומות)</span>
                            <ArrowLeft className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-14 md:py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 blur-[120px] -z-10" />
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-10 md:mb-16">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold via-white to-gold inline-block">
                            למה לבחור במוניות גולדה?
                        </h2>
                        <p className="text-gray-400 mt-3 max-w-2xl mx-auto text-sm sm:text-lg">
                            שירות המוניות המקצועי בישראל לנסיעות לנתב"ג ובחזרה. דייקנות, נוחות ובטיחות מעל הכל.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                        {[
                            { icon: <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" />, title: 'בטיחות מקסימלית', desc: 'רכבים חדישים ומתוחזקים בקפידה לכל נסיעה.' },
                            { icon: <ArrowLeftRight className="w-6 h-6 sm:w-7 sm:h-7" />, title: 'מחיר הוגן ושקוף', desc: 'הערכת מחיר ידועה מראש — ללא הפתעות וחיובים מיותרים.' },
                            { icon: <CreditCard className="w-6 h-6 sm:w-7 sm:h-7" />, title: 'תשלום גמיש', desc: 'מזומן, ביט או פייבוקס — מה שנוח לכם.' },
                            { icon: <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7" />, title: 'ניטור טיסות אונליין', desc: 'אנחנו עוקבים אחרי הטיסה שלכם כדי לחכות לכם בזמן.' },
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
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 text-gold px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold">
                                <MapPin className="w-4 h-4" />
                                מדריך איסוף מנתב"ג
                            </div>
                            <h2 className="text-2xl sm:text-4xl font-extrabold">איפה נפגשים בנתב"ג?</h2>
                            <p className="text-gray-300 text-sm sm:text-lg leading-relaxed">
                                אנחנו יודעים כמה חשוב לראות נהג מחייך מיד אחרי הנחיתה.
                                הנה נקודות המפגש הקבועות והנוחות שלנו בשדה התעופה בן גוריון:
                            </p>

                            <div className="space-y-4">
                                <div className="flex gap-4 items-start bg-black/30 border border-white/10 p-4 rounded-2xl">
                                    <div className="w-10 h-10 bg-gold/20 border border-gold/30 rounded-xl flex items-center justify-center shrink-0 text-gold font-extrabold">3</div>
                                    <div>
                                        <h4 className="text-base sm:text-lg font-bold mb-0.5">טרמינל 3</h4>
                                        <p className="text-gray-400 text-xs sm:text-sm">קומה 2 (מפלס הביניים), שער 23. הנהג מחכה לכם עם תיאום חי בוואטסאפ.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start bg-black/30 border border-white/10 p-4 rounded-2xl">
                                    <div className="w-10 h-10 bg-gold/20 border border-gold/30 rounded-xl flex items-center justify-center shrink-0 text-gold font-extrabold">1</div>
                                    <div>
                                        <h4 className="text-base sm:text-lg font-bold mb-0.5">טרמינל 1</h4>
                                        <p className="text-gray-400 text-xs sm:text-sm">ביציאה מהטרמינל, בחניון המוניות המוזמנות (בתיאום ישיר מול הנהג).</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sleek 3-Step VIP Arrival Card */}
                        <div className="bg-gradient-to-br from-[#141414] via-[#111111] to-[#0a0a0a] border border-gold/25 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
                            <div className="absolute -top-16 -left-16 w-48 h-48 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
                            <div className="flex items-center gap-3 relative z-10">
                                <div className="w-11 h-11 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                                    <Plane className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-extrabold text-white">איך עובד איסוף מנחיתה?</h3>
                                    <p className="text-xs text-gray-400">3 שלבים פשוטים בדרך הביתה ברוגע</p>
                                </div>
                            </div>

                            <ol className="space-y-4 relative z-10">
                                {[
                                    { step: '1', title: 'שולחים מספר טיסה בוואטסאפ', desc: 'מספר טיסה, יעד וכמות נוסעים/מזוודות — זה הכל.' },
                                    { step: '2', title: 'עוקבים אחרי הנחיתה בזמן אמת', desc: 'הטיסה התעכבה? אנחנו מתאימים את ההגעה אוטומטית וללא חיוב נוסף.' },
                                    { step: '3', title: 'הנהג אוסף אתכם ישירות לרכב ממוזג', desc: 'איסוף משער 23 (טרמינל 3) או טרמינל 1, ישר לפתח הבית.' }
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
                                eventParams={{
                                    cta_location: 'arrival_card',
                                    source_city: 'general',
                                    page_language: 'he'
                                }}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative z-10 w-full bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold py-3.5 px-5 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,211,102,0.25)] transition-all active:scale-[0.99]"
                            >
                                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                                <span>תאמו איסוף מנחיתה בוואטסאפ</span>
                            </AnalyticsLink>
                        </div>
                    </div>
                </div>
            </section>

            <ParkingComparison />

            {/* Traveler's Checklist */}
            <section className="py-14 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto bg-gradient-to-br from-surface to-dark-bg border border-gold/20 rounded-3xl sm:rounded-[36px] p-6 sm:p-10 relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 sm:mb-8 flex items-center gap-3">
                                <ListChecks className="text-gold w-7 h-7 sm:w-9 sm:h-9 shrink-0" />
                                <span>צ&apos;ק ליסט לטסים לחו"ל</span>
                            </h2>

                            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-4 text-sm sm:text-base">
                                {[
                                    'דרכון בתוקף ל-6 חודשים לפחות',
                                    'ביטוח נסיעות מעודכן',
                                    'הזמנת מונית גולדה מראש (אפס לחץ)',
                                    'בדיקת טרמינל (1 או 3)',
                                    'צ\'ק-אין אונליין לחסכון בזמן',
                                    'שקילת המזוודות בבית',
                                    'מטען נייד ומתאמים לחשמל',
                                    'צילום של מסמכים חשובים בנייד',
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
                                    💡 טיפ מגולדה: מומלץ לשריין מונית לפחות 12–24 שעות לפני הטיסה כדי להבטיח נהג זמין ושקט נפשי מוחלט בדרך לשדה.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Testimonials lang="he" />
            <FAQ lang="he" />
        </main>
    );
}
