import type { Metadata } from 'next';
import Link from 'next/link';
import { Baby, ShieldCheck, CheckCircle2, ArrowLeft, Users } from 'lucide-react';
import Hero from '@/components/Hero';
import Testimonials from '@/components/Testimonials';
import AnalyticsLink from '@/components/AnalyticsLink';
import WhatsAppIcon, { buildWhatsAppUrl } from '@/components/WhatsAppIcon';
import { CITIES } from '@/lib/cities';
import { SITE_CONFIG } from '@/lib/site-config';
import { getFAQSchema, getBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'מונית לנתב"ג עם כיסא תינוק ובוסטר | נסיעה בטוחה למשפחות | מוניות גולדה',
    description: 'הזמנת מונית לנתב"ג עם כיסא תינוק, סלקל או בוסטר תקני. נהגים סבלניים ומורשים, רכבים גדולים למשפחות ועגלות, וזמינות 24/7 בוואטסאפ.',
    keywords: [
        'מונית לנתב"ג עם כיסא תינוק',
        'מונית עם בוסטר לנתב"ג',
        'מונית עם כיסא בטיחות לתינוק',
        'הסעה לנתב"ג עם ילדים',
        'מונית מנתב"ג עם כיסא תינוק'
    ],
    alternates: {
        canonical: 'https://www.goldacabs.co.il/baby-seat-taxi',
    },
    openGraph: {
        title: 'מונית לנתב"ג עם כיסא תינוק ובוסטר | מוניות גולדה VIP',
        description: 'טסים עם תינוק או פעוטות? הנהג מגיע מצויד מראש בכיסא בטיחות תקני ונקי — אפס דאגות בדרך לטרמינל.',
        url: 'https://www.goldacabs.co.il/baby-seat-taxi',
        locale: 'he_IL',
        type: 'website',
        images: [{ url: 'https://www.goldacabs.co.il/og-image.jpg?v=2', width: 1200, height: 630, alt: 'מונית לנתב"ג עם כיסא תינוק ובוסטר - מוניות גולדה' }]
    }
};

const BABY_SEAT_FAQS = [
    {
        q: 'כמה עולה להוסיף כיסא תינוק או בוסטר למונית?',
        a: 'תוספת שקופה של 40₪ לכיסא בטיחות תקני (סלקל, כיסא תינוק או בוסטר בהתאם לגיל ומשקל הילד). במחשבון למעלה הכיסא כבר מסומן מראש.'
    },
    {
        q: 'אפשר להזמין יותר מכיסא בטיחות אחד לאותה נסיעה?',
        a: 'בהחלט! ציינו בוואטסאפ את גילאי הילדים וכמה כיסאות/בוסטרים נדרשים, ונתאים לכם רכב מרווח (ספיישל או ואן) מצויד בהתאם.'
    },
    {
        q: 'האם יש מקום גם לעגלת תינוק ומזוודות גדולות?',
        a: 'כן. רכבי הסטיישן והוואן שלנו כוללים תא מטען גדול שמכיל בנוחות עגלה מתקפלת ומזוודות משפחתיות. מומלץ לציין זאת בהודעה כדי שנשלח את הרכב המתאים ביותר.'
    },
    {
        q: 'האם אפשר לשריין כיסא תינוק גם לאיסוף בחזור מנתב"ג?',
        a: 'בוודאי! סמנו במחשבון את מתג "שריין גם איסוף בחזור מנתב״ג" והנהג ימתין לכם בנחיתה מצויד בכיסא המתאים לילד.'
    }
];

const POPULAR_CITIES = ['tel-aviv', 'raanana', 'herzliya', 'kfar-saba', 'netanya', 'modiin', 'petah-tikva', 'rishon-lezion'];

export default function BabySeatTaxiPage() {
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Airport Taxi with Baby Seat & Booster',
        'provider': { '@id': SITE_CONFIG.businessId },
        'areaServed': { '@type': 'Country', 'name': 'Israel' },
        'name': 'מונית לנתב"ג עם כיסא תינוק ובוסטר',
        'description': 'הסעות בטוחות לנתב"ג ומנתב"ג עם כיסאות בטיחות, סלקל ובוסטר בתיאום מראש.'
    };
    const faqSchema = getFAQSchema(BABY_SEAT_FAQS);
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'דף הבית', url: 'https://www.goldacabs.co.il' },
        { name: 'מונית עם כיסא תינוק לנתב"ג', url: 'https://www.goldacabs.co.il/baby-seat-taxi' }
    ]);

    return (
        <main className="min-h-screen bg-dark-bg text-white" dir="rtl">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            <Hero
                lang="he"
                isSubPage={true}
                customTitle="מונית לנתב״ג עם כיסא תינוק"
                customSubtitle="טסים עם ילדים ותינוקות? הנהג מגיע מצויד מראש בכיסא בטיחות תקני או בוסטר • תא מטען גדול לעגלה ומזוודות • הזמנה בוואטסאפ 24/7"
                defaultBabySeat={true}
            />

            <section className="py-14 md:py-20 bg-white/[0.02] border-y border-white/5">
                <div className="container mx-auto px-4 max-w-5xl space-y-10">
                    <div className="grid sm:grid-cols-3 gap-4">
                        <div className="bg-surface/70 border border-white/10 p-6 rounded-3xl space-y-2">
                            <Baby className="w-7 h-7 text-gold" />
                            <h2 className="font-bold text-lg">סלקל, כיסא תינוק ובוסטר</h2>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                התאמה מדויקת לגיל הילד (תינוק, פעוט או בוסטר). רק מציינים גיל בהודעת הוואטסאפ.
                            </p>
                        </div>
                        <div className="bg-surface/70 border border-white/10 p-6 rounded-3xl space-y-2">
                            <ShieldCheck className="w-7 h-7 text-gold" />
                            <h2 className="font-bold text-lg">נקי, תקני וללא לחץ</h2>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                לא צריך לסחוב כיסא כבד לטרמינל או לנסוע בלי חגורה תקנית. הנהג מחכה מוכן ובסבלנות.
                            </p>
                        </div>
                        <div className="bg-surface/70 border border-white/10 p-6 rounded-3xl space-y-2">
                            <Users className="w-7 h-7 text-gold" />
                            <h2 className="font-bold text-lg">מקום לעגלות ומזוודות</h2>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                אפשרות למונית גדולה (ואן 5–7 מקומות) לכל המשפחה המורחבת עם עגלות ותיקים.
                            </p>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-gold/10 to-surface border border-gold/25 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-start">
                        <div className="space-y-1">
                            <h3 className="text-xl font-extrabold text-white">טסים בקרוב עם הקטנטנים?</h3>
                            <p className="text-sm text-gray-300">שלחו גילאי ילדים, כמות עגלות ומזוודות — ונתאים לכם רכב בטוח ומרווח.</p>
                        </div>
                        <AnalyticsLink
                            href={buildWhatsAppUrl('היי מוניות גולדה, אשמח להזמין מונית לנתב״ג עם כיסא תינוק / בוסטר')}
                            eventName="whatsapp_click"
                            eventParams={{ cta_location: 'baby_seat_cta_banner', page_language: 'he' }}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold px-7 py-4 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2 shrink-0 shadow-[0_0_20px_rgba(37,211,102,0.25)]"
                        >
                            <WhatsAppIcon className="w-5 h-5" />
                            <span>שריינו כיסא תינוק בוואטסאפ</span>
                        </AnalyticsLink>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-extrabold text-center text-gold">שירות למשפחות מכל הארץ</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {POPULAR_CITIES.map((key) => {
                                const city = CITIES[key];
                                if (!city) return null;
                                return (
                                    <Link
                                        key={key}
                                        href={`/taxi-${key}`}
                                        className="bg-white/5 hover:bg-gold/10 border border-white/10 hover:border-gold/40 rounded-xl p-3 text-center text-xs sm:text-sm font-semibold text-gray-200 hover:text-gold transition-all"
                                    >
                                        מונית עם כיסא מ{city.he.name}
                                    </Link>
                                );
                            })}
                        </div>
                        <div className="flex flex-wrap justify-center gap-5 pt-2">
                            <Link href="/large-taxi" className="inline-flex items-center gap-1.5 text-sm font-bold text-gold hover:underline">
                                <span>מוניות גדולות למשפחות (5–20 מקומות)</span>
                                <ArrowLeft className="w-4 h-4" />
                            </Link>
                            <Link href="/price-list" className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-300 hover:text-gold">
                                <span>למחירון המלא</span>
                                <ArrowLeft className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-6">שאלות נפוצות — כיסאות בטיחות</h2>
                        {BABY_SEAT_FAQS.map((faq, idx) => (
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
