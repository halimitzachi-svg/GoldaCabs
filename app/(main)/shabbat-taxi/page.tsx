import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ShieldCheck, CheckCircle2, ArrowLeft, MoonStar, CalendarCheck2 } from 'lucide-react';
import Hero from '@/components/Hero';
import Testimonials from '@/components/Testimonials';
import AnalyticsLink from '@/components/AnalyticsLink';
import WhatsAppIcon, { buildWhatsAppUrl } from '@/components/WhatsAppIcon';
import { CITIES } from '@/lib/cities';
import { SITE_CONFIG } from '@/lib/site-config';
import { getFAQSchema, getBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'מונית לנתב"ג בשבת ובחג 24/7 | הזמנה מראש בוואטסאפ | מוניות גולדה',
    description: 'צריכים מונית לנתב"ג בשבת, שישי בערב או בחג? מוניות גולדה זמינות 24/7 עם שריון מראש, מחיר שקוף ידוע מראש ונהג אישי שמגיע בזמן. כולל מוניות גדולות למשפחות.',
    keywords: [
        'מונית לנתב"ג בשבת',
        'הזמנת מונית בשבת לשדה התעופה',
        'מונית מנתב"ג בשבת',
        'מונית לנתב"ג בחג',
        'הסעה לשדה התעופה בשבת'
    ],
    alternates: {
        canonical: 'https://www.goldacabs.co.il/shabbat-taxi',
    },
    openGraph: {
        title: 'מונית לנתב"ג בשבת ובחג 24/7 | מוניות גולדה VIP',
        description: 'כשאין רכבת ואין תחבורה ציבורית — אנחנו דואגים לכם למונית מדלת הבית לטרמינל בזמן מדויק. שריון מראש בוואטסאפ.',
        url: 'https://www.goldacabs.co.il/shabbat-taxi',
        locale: 'he_IL',
        type: 'website',
        images: [{ url: 'https://www.goldacabs.co.il/og-image.jpg?v=2', width: 1200, height: 630, alt: 'מונית לנתב"ג בשבת ובחג - מוניות גולדה' }]
    }
};

const SHABBAT_FAQS = [
    {
        q: 'האם אתם עובדים בשישי בערב, שבת בבוקר ובחגי ישראל?',
        a: 'כן. מוניות גולדה פועלות 24 שעות ביממה, 7 ימים בשבוע — כולל ימי שישי, שבתות, מוצאי שבת וכל חגי ישראל (ראש השנה, סוכות, פסח ועוד).'
    },
    {
        q: 'כמה זמן מראש כדאי לשריין מונית לשבת או לחג?',
        a: 'בשל הביקוש הגבוה כשאין תחבורה ציבורית, מומלץ לשריין מונית לפחות 24–48 שעות מראש בוואטסאפ כדי להבטיח זמינות מלאה ושריון נהג אישי. במקרים דחופים ניתן לפנות גם ברגע האחרון.'
    },
    {
        q: 'איך מחושב המחיר למונית לנתב"ג בשבת?',
        a: 'התמחור שקוף ומחושב לפי תעריפי המוניות הרשמיים: תעריף ב׳ (לילה וסוף שבוע) או תעריף ג׳ (שיא שבת וחג). תוכלו לראות את ההערכה מראש במחשבון ולקבל אישור סופי בוואטסאפ.'
    },
    {
        q: 'האם יש מוניות גדולות בשבת למשפחה עם מזוודות?',
        a: 'כן. אנו מספקים גם רכבי ואן (5–7 נוסעים) ומיניבוסים (8–20 נוסעים) לנסיעות שבת וחג לנתב"ג ומנתב"ג בתיאום מראש.'
    }
];

const POPULAR_CITIES = ['tel-aviv', 'raanana', 'herzliya', 'netanya', 'kfar-saba', 'petah-tikva', 'rishon-lezion', 'haifa'];

export default function ShabbatTaxiPage() {
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': '24/7 Shabbat & Holiday Airport Taxi Service',
        'provider': { '@id': SITE_CONFIG.businessId },
        'areaServed': { '@type': 'Country', 'name': 'Israel' },
        'name': 'מונית לנתב"ג בשבת ובחג 24/7',
        'description': 'שירות הזמנת מוניות מראש לנתב"ג ומנתב"ג בשבתות, ימי שישי בערב וחגי ישראל.'
    };
    const faqSchema = getFAQSchema(SHABBAT_FAQS);
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'דף הבית', url: 'https://www.goldacabs.co.il' },
        { name: 'מונית לנתב"ג בשבת ובחג', url: 'https://www.goldacabs.co.il/shabbat-taxi' }
    ]);

    return (
        <main className="min-h-screen bg-dark-bg text-white" dir="rtl">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            <Hero
                lang="he"
                isSubPage={true}
                customTitle="מונית לנתב״ג בשבת ובחג"
                customSubtitle="אין רכבת בשבת? משריינים נהג אישי מדלת הבית ישירות לטרמינל 24/7 • פרטי נהג מראש בוואטסאפ • מחיר שקוף"
            />

            <section className="py-14 md:py-20 bg-white/[0.02] border-y border-white/5">
                <div className="container mx-auto px-4 max-w-5xl space-y-10">
                    <div className="grid sm:grid-cols-3 gap-4">
                        <div className="bg-surface/70 border border-white/10 p-6 rounded-3xl space-y-2">
                            <CalendarCheck2 className="w-7 h-7 text-gold" />
                            <h2 className="font-bold text-lg">שריון מובטח מראש</h2>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                לא סומכים על המזל באפליקציות בשבת בבוקר. משריינים נהג ומקבלים את פרטיו מראש בוואטסאפ.
                            </p>
                        </div>
                        <div className="bg-surface/70 border border-white/10 p-6 rounded-3xl space-y-2">
                            <MoonStar className="w-7 h-7 text-gold" />
                            <h2 className="font-bold text-lg">זמינות מלאה בשבת וחג</h2>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                שישי בערב, שבת ב-04:00 לפנות בוקר, מוצ״ש וחגים — כולל איסוף מנחיתות עם מעקב טיסה חי.
                            </p>
                        </div>
                        <div className="bg-surface/70 border border-white/10 p-6 rounded-3xl space-y-2">
                            <ShieldCheck className="w-7 h-7 text-gold" />
                            <h2 className="font-bold text-lg">מחיר ידוע לפני היציאה</h2>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                תעריף ב׳ / ג׳ שקוף לחלוטין מראש, ללא הפתעות, עם תשלום נוח במזומן, ביט או פייבוקס.
                            </p>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-gold/10 to-surface border border-gold/25 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-start">
                        <div className="space-y-1">
                            <h3 className="text-xl font-extrabold text-white">טסים בשישי, שבת או חג הקרוב?</h3>
                            <p className="text-sm text-gray-300">שלחו יום, שעה ועיר איסוף — ונשריין לכם נהג מאושר תוך דקות.</p>
                        </div>
                        <AnalyticsLink
                            href={buildWhatsAppUrl('היי מוניות גולדה, אשמח לשריין מונית לנתב״ג בשבת / חג')}
                            eventName="whatsapp_click"
                            eventParams={{ cta_location: 'shabbat_cta_banner', page_language: 'he' }}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold px-7 py-4 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2 shrink-0 shadow-[0_0_20px_rgba(37,211,102,0.25)]"
                        >
                            <WhatsAppIcon className="w-5 h-5" />
                            <span>שריינו מונית לשבת בוואטסאפ</span>
                        </AnalyticsLink>
                    </div>

                    {/* Popular Cities */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-extrabold text-center text-gold">מונית לנתב״ג בשבת מערים מובילות</h2>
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
                                        מונית בשבת מ{city.he.name}
                                    </Link>
                                );
                            })}
                        </div>
                        <div className="text-center pt-1">
                            <Link href="/price-list" className="inline-flex items-center gap-1.5 text-sm font-bold text-gold hover:underline">
                                <span>למחירון המלא של כל הערים</span>
                                <ArrowLeft className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* FAQs */}
                    <div className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-6">שאלות נפוצות — שבת וחגים</h2>
                        {SHABBAT_FAQS.map((faq, idx) => (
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
