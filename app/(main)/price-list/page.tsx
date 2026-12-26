import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Clock, CreditCard, Users, ArrowLeft, Info } from 'lucide-react';
import CityPriceDirectory from '@/components/CityPriceDirectory';
import ParkingComparison from '@/components/ParkingComparison';
import AnalyticsLink from '@/components/AnalyticsLink';
import WhatsAppIcon, { buildWhatsAppUrl } from '@/components/WhatsAppIcon';
import { getBusinessSchema, getFAQSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'מחירון מוניות לנתב"ג 2026 | כמה עולה מונית לנתב"ג מכל עיר? | מוניות גולדה',
    description: 'מחירון מוניות לנתב"ג מעודכן לשנת 2026. בדקו כמה עולה מונית ספיישל או מונית גדולה לנתב"ג מכל עיר בישראל עם חיפוש מהיר והזמנה ישירה בוואטסאפ 24/7.',
    keywords: [
        'מחירון מוניות לנתב"ג',
        'כמה עולה מונית לנתב"ג',
        'מחירון מוניות לנתב"ג 2026',
        'עלות מונית לשדה התעופה',
        'מוניות גולדה מחירון'
    ],
    alternates: {
        canonical: 'https://www.goldacabs.co.il/price-list',
    },
    openGraph: {
        title: 'מחירון מוניות לנתב"ג 2026 | מוניות גולדה VIP',
        description: 'מחיר שקוף מראש לכל יישוב בישראל והזמנה ישירה בוואטסאפ 24/7.',
        url: 'https://www.goldacabs.co.il/price-list',
        locale: 'he_IL',
        type: 'website',
        images: [
            {
                url: 'https://www.goldacabs.co.il/og-image.jpg?v=2',
                width: 1200,
                height: 630,
                alt: 'מחירון מוניות לנתב"ג 2026 - מוניות גולדה VIP',
            }
        ]
    }
};

const PRICE_LIST_FAQS = [
    {
        q: 'האם המחירים במחירון כוללים תעריף לילה או שבת?',
        a: 'המחירים המוצגים בטבלה הם הערכת בסיס שקופה בתעריף יום (תעריף א׳) ממרכז כל עיר למונית רגילה עד 4 נוסעים. בשעות הלילה (21:00–06:00), סופי שבוע וחגים חל תעריף ב׳ או ג׳ בהתאם לחוק, וניתן לחשב את המחיר המדויק מראש במחשבון או בוואטסאפ.'
    },
    {
        q: 'האם יש תוספת מחיר על מזוודות?',
        a: 'לא. במוניות גולדה אין חיוב נפרד לכל מזוודה. גודל הרכב (ספיישל, ואן או מיניבוס) מותאם מראש לכמות הנוסעים והמזוודות שלכם כדי שתסעו בנוחות מלאה.'
    },
    {
        q: 'כמה עולה מונית גדולה לנתב"ג למשפחה או קבוצה?',
        a: 'מונית גדולה (ואן ל-5 עד 7 נוסעים עם עד 8 מזוודות) מתומחרת במקדם שקוף של פי 1.4 ממחיר מונית רגילה. למיניבוסים של 8 עד 20 נוסעים ניתן לקבל הצעת מחיר מדויקת בוואטסאפ תוך דקה.'
    },
    {
        q: 'האם נסיעה דרך כביש 6 כלולה במחיר?',
        a: 'הנסיעה דרך כביש 6 היא אופציונלית לבחירתכם כדי לקצר זמני נסיעה משמעותית (בעיקר מאזור הצפון, השרון והדרום), וכוללת תוספת אגרה שקופה מראש של 20₪–50₪ בהתאם למרחק.'
    },
    {
        q: 'איך ניתן לשלם עבור הנסיעה?',
        a: 'ניתן לשלם בנוחות במזומן, באפליקציית Bit או ב-Paybox ישירות מול הנהג, והמחיר הסופי מתואם מראש לפני היציאה לנסיעה.'
    }
];

export default function PriceListPage() {
    const businessSchema = getBusinessSchema();
    const faqSchema = getFAQSchema(PRICE_LIST_FAQS);

    return (
        <main className="min-h-screen bg-dark-bg text-white pt-24 pb-16" dir="rtl">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <div className="container mx-auto px-4 max-w-6xl space-y-10">
                {/* Page Header */}
                <div className="text-center space-y-4 max-w-3xl mx-auto">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs sm:text-sm font-bold">
                        מחירון שקוף מעודכן 2026
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
                        מחירון מוניות <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-[#F4E085] to-gold">לנתב״ג</span>
                    </h1>
                    <p className="text-gray-300 text-sm sm:text-lg leading-relaxed">
                        כמה עולה מונית לנתב״ג? חפשו את היישוב שלכם, צפו בהערכת המחיר ההתחלתית ושריינו מונית בקליק ישירות בוואטסאפ 24/7.
                    </p>
                </div>

                {/* Searchable Directory of All Cities */}
                <CityPriceDirectory />

                {/* Transparent Pricing Explanation */}
                <section className="bg-gradient-to-br from-surface/90 to-dark-bg border border-gold/20 rounded-3xl p-6 sm:p-8 space-y-6">
                    <div className="flex items-center gap-3">
                        <Info className="w-6 h-6 text-gold shrink-0" />
                        <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                            איך מחושב המחיר במוניות גולדה?
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4 text-sm">
                        <div className="bg-black/35 border border-white/10 rounded-2xl p-4 space-y-1.5">
                            <div className="flex items-center gap-2 text-gold font-bold">
                                <Clock className="w-4 h-4" />
                                <span>תעריפי נסיעה שקופים</span>
                            </div>
                            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                                תעריף א׳ (יום), תעריף ב׳ (לילה 21:00–06:00 וערב שבת) ותעריף ג׳ (שיא שבת וחג) — תמיד ידוע מראש לפני הנסיעה.
                            </p>
                        </div>

                        <div className="bg-black/35 border border-white/10 rounded-2xl p-4 space-y-1.5">
                            <div className="flex items-center gap-2 text-gold font-bold">
                                <ShieldCheck className="w-4 h-4" />
                                <span>ללא עמלות מזוודות נסתרות</span>
                            </div>
                            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                                אין חיוב נפרד לכל מזוודה. המחיר מותאם אך ורק למרחק, שעת הנסיעה וגודל הרכב הנדרש לקבוצה שלכם.
                            </p>
                        </div>

                        <div className="bg-black/35 border border-white/10 rounded-2xl p-4 space-y-1.5">
                            <div className="flex items-center gap-2 text-gold font-bold">
                                <CreditCard className="w-4 h-4" />
                                <span>תשלום נוח וגמיש</span>
                            </div>
                            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                                מזומן, ביט (Bit) או פייבוקס (Paybox) ישירות מול הנהג. אפשרות להוספת כסא תינוק (+40₪) וכביש 6 בתיאום מראש.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <Link
                            href="/large-taxi"
                            className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-gold/30 text-gold font-bold px-5 py-3.5 rounded-2xl text-sm transition-all"
                        >
                            <Users className="w-4 h-4" />
                            <span>מחירי מוניות גדולות ומיניבוסים (6–20 מקומות)</span>
                            <ArrowLeft className="w-4 h-4" />
                        </Link>
                        <AnalyticsLink
                            href={buildWhatsAppUrl('היי מוניות גולדה, אשמח לקבל הצעת מחיר מדויקת למונית לנתב״ג')}
                            eventName="whatsapp_click"
                            eventParams={{ cta_location: 'price_list_bottom', page_language: 'he' }}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold px-6 py-3.5 rounded-2xl text-sm transition-all shadow-[0_0_20px_rgba(37,211,102,0.25)]"
                        >
                            <WhatsAppIcon className="w-5 h-5" />
                            <span>קבלו הצעת מחיר מדויקת בוואטסאפ</span>
                        </AnalyticsLink>
                    </div>
                </section>

                {/* Pricing FAQs */}
                <ParkingComparison />

                <section className="max-w-4xl mx-auto space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-6">
                        שאלות נפוצות על מחירי מוניות לנתב״ג
                    </h2>
                    {PRICE_LIST_FAQS.map((faq, idx) => (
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
