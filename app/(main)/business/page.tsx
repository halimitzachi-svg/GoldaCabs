import type { Metadata } from 'next';
import Link from 'next/link';
import { Briefcase, Plane, ShieldCheck, Globe, Clock, CheckCircle2, ArrowLeft } from 'lucide-react';
import Hero from '@/components/Hero';
import Testimonials from '@/components/Testimonials';
import AnalyticsLink from '@/components/AnalyticsLink';
import WhatsAppIcon, { buildWhatsAppUrl } from '@/components/WhatsAppIcon';
import { SITE_CONFIG } from '@/lib/site-config';
import { getFAQSchema, getBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'מוניות VIP לעסקים, הייטק ואיסוף אורחים מחו"ל | מוניות גולדה',
    description: 'שירות הסעות VIP קבוע לחברות הייטק, משרדים ומנהלים לנתב"ג ומנתב"ג. נהגים דוברי אנגלית, קבלת פנים Meet & Greet עם שלט שמי, זמינות 24/7 ותיאום מהיר בוואטסאפ.',
    keywords: [
        'מוניות VIP לעסקים',
        'הסעות מנהלים לנתב"ג',
        'איסוף אורחים מחו"ל מנתב"ג',
        'מוניות לחברות הייטק',
        'נהג פרטי לנתב"ג'
    ],
    alternates: {
        canonical: 'https://www.goldacabs.co.il/business',
    },
    openGraph: {
        title: 'מוניות VIP לעסקים, הייטק ואורחים מחו"ל | מוניות גולדה',
        description: 'פתרון הסעות אמין וייצוגי למנהלות משרד, חברות הייטק ומשלחות מחו"ל. שירות Meet & Greet בנתב"ג.',
        url: 'https://www.goldacabs.co.il/business',
        locale: 'he_IL',
        type: 'website',
        images: [{ url: 'https://www.goldacabs.co.il/og-image.jpg?v=2', width: 1200, height: 630, alt: 'מוניות VIP לעסקים - מוניות גולדה' }]
    }
};

const BUSINESS_FAQS = [
    {
        q: 'האם אתם מציעים שירות Meet & Greet לאורחים מחו"ל בנתב"ג?',
        a: 'כן. הנהג עוקב אחרי הנחיתה בזמן אמת, מתאם את המפגש ישירות בוואטסאפ באנגלית/עברית וממתין בטרמינל 3 (קומה 2, שער 23) או טרמינל 1.'
    },
    {
        q: 'האם הנהגים דוברי אנגלית ונותנים שירות ייצוגי?',
        a: 'בהחלט. אנו מתמחים באיסוף מנכ"לים, משקיעים ואורחי חברות הייטק מאזור הרצליה פיתוח, רמת החייל, תל אביב, הבורסה ברמת גן ופארק המדע ברחובות.'
    },
    {
        q: 'האם אפשר לעבוד באופן קבוע עם מנהלת משרד או מזכירת מנכ"ל?',
        a: 'כן. ניתן לפתוח קשר שוטף ישירות בוואטסאפ — שולחים פרטי טיסה ושעת איסוף ומקבלים אישור מהיר ופרטי נהג מראש לפני כל נסיעה.'
    }
];

export default function BusinessPage() {
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Corporate VIP Airport Transfer & Executive Chauffeur',
        'provider': { '@id': SITE_CONFIG.businessId },
        'areaServed': { '@type': 'Country', 'name': 'Israel' },
        'name': 'מוניות VIP לעסקים, הייטק ואיסוף אורחים מחו"ל',
        'description': 'שירות הסעות עסקי ייצוגי לנתב"ג ומנתב"ג עם נהגים דוברי אנגלית, מעקב טיסות ושירות Meet & Greet.'
    };
    const faqSchema = getFAQSchema(BUSINESS_FAQS);
    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'דף הבית', url: 'https://www.goldacabs.co.il' },
        { name: 'מוניות VIP לעסקים והייטק', url: 'https://www.goldacabs.co.il/business' }
    ]);

    return (
        <main className="min-h-screen bg-dark-bg text-white" dir="rtl">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            <Hero
                lang="he"
                isSubPage={true}
                customTitle="מוניות VIP לעסקים והייטק"
                customSubtitle="איסוף והסעות ייצוגיות למנהלים, משלחות ואורחים מחו״ל • נהגים דוברי אנגלית • מעקב טיסות חי ושירות Meet & Greet בנתב״ג"
            />

            <section className="py-14 md:py-20 bg-white/[0.02] border-y border-white/5">
                <div className="container mx-auto px-4 max-w-5xl space-y-10">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { icon: Plane, title: 'Meet & Greet בנתב״ג', desc: 'קבלת פנים מסודרת לאורחים מחו״ל עם ניטור נחיתה חי.' },
                            { icon: Globe, title: 'נהגים דוברי אנגלית', desc: 'תקשורת ישירה, אדיבה ומקצועית עם תיירים ואנשי עסקים.' },
                            { icon: Clock, title: 'דיוק של 100%', desc: 'הגעה 5–10 דקות לפני הזמן ועדכון פרטי נהג מראש.' },
                            { icon: Briefcase, title: 'פתרון גם למשלחות', desc: 'רכבי מנהלים, ואן (7 מקומות) ומיניבוסים עד 20 איש.' }
                        ].map((item, i) => (
                            <div key={i} className="bg-surface/70 border border-white/10 p-5 rounded-3xl space-y-2">
                                <item.icon className="w-7 h-7 text-gold" />
                                <h2 className="font-bold text-base sm:text-lg">{item.title}</h2>
                                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* Tech Hubs */}
                    <div className="bg-surface/60 border border-gold/20 rounded-3xl p-6 sm:p-8 space-y-4">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-gold flex items-center gap-2">
                            <ShieldCheck className="w-6 h-6" />
                            <span>אזורי תעסוקה והייטק מובילים שאנו משרתים</span>
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm text-gray-200">
                            {[
                                { label: 'הרצליה פיתוח ומרינה', href: '/taxi-herzliya' },
                                { label: 'תל אביב / רמת החייל / שרונה', href: '/taxi-tel-aviv' },
                                { label: 'מתחם הבורסה, רמת גן', href: '/taxi-ramat-gan' },
                                { label: 'רעננה וכפר סבא הירוקה', href: '/taxi-raanana' },
                                { label: 'פארק המדע, רחובות', href: '/taxi-rehovot' },
                                { label: 'פארק ההייטק, באר שבע', href: '/taxi-beer-sheva' }
                            ].map((hub) => (
                                <Link
                                    key={hub.href}
                                    href={hub.href}
                                    className="bg-black/35 hover:bg-gold/10 border border-white/10 hover:border-gold/40 rounded-xl px-4 py-3 font-medium transition-all flex items-center justify-between gap-2"
                                >
                                    <span>{hub.label}</span>
                                    <ArrowLeft className="w-4 h-4 text-gold shrink-0" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-gold/10 to-surface border border-gold/25 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-start">
                        <div className="space-y-1">
                            <h3 className="text-xl font-extrabold text-white">מנהלת משרד או מתאמת נסיעות?</h3>
                            <p className="text-sm text-gray-300">שמרו אותנו בוואטסאפ לתיאום מהיר של נסיעות קבועות ואורחים מחו״ל 24/7.</p>
                        </div>
                        <AnalyticsLink
                            href={buildWhatsAppUrl('היי מוניות גולדה, אני פונה מטעם חברה / עסק לגבי הסעות VIP לנתב״ג ואורחים מחו״ל')}
                            eventName="whatsapp_click"
                            eventParams={{ cta_location: 'business_cta_banner', page_language: 'he' }}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold px-7 py-4 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2 shrink-0 shadow-[0_0_20px_rgba(37,211,102,0.25)]"
                        >
                            <WhatsAppIcon className="w-5 h-5" />
                            <span>לתיאום עסקי בוואטסאפ</span>
                        </AnalyticsLink>
                    </div>

                    <div className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-6">שאלות נפוצות — לקוחות עסקיים</h2>
                        {BUSINESS_FAQS.map((faq, idx) => (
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
