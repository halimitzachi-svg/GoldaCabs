'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { dictionary, Locale } from '@/lib/dictionary';
import { motion, AnimatePresence } from 'framer-motion';
import { sendGAEvent } from '@next/third-parties/google';
import WhatsAppIcon, { buildWhatsAppUrl } from './WhatsAppIcon';

export default function FAQ({ lang = 'he' }: { lang?: Locale }) {
    const t = dictionary[lang].faq;
    const isRTL = lang === 'he';
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const whatsappUrl = buildWhatsAppUrl(
        isRTL
            ? 'היי מוניות גולדה, יש לי שאלה לגבי נסיעה לנתב״ג / מנתב״ג'
            : 'Hi GoldaCabs, I have a question about a Ben Gurion Airport transfer'
    );

    return (
        <section className="py-14 md:py-24 bg-dark-bg/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-10 md:mb-14 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-wider">
                        <HelpCircle className="w-3 h-3" />
                        <span>FAQ</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white">{t.title}</h2>
                </div>

                <div className="max-w-3xl mx-auto space-y-3" dir={isRTL ? 'rtl' : 'ltr'}>
                    {t.questions.map((item, index) => (
                        <div
                            key={index}
                            className="group border border-white/10 rounded-2xl bg-surface/40 backdrop-blur-sm overflow-hidden transition-all hover:border-gold/30"
                        >
                            <button
                                type="button"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between gap-4 p-4 sm:p-6 text-start cursor-pointer"
                            >
                                <span className={`text-base sm:text-lg font-bold transition-colors ${openIndex === index ? 'text-gold' : 'text-white'}`}>
                                    {item.q}
                                </span>
                                {openIndex === index ? (
                                    <ChevronUp className="w-5 h-5 text-gold shrink-0" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-gray-500 group-hover:text-white shrink-0" />
                                )}
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-gray-300 text-sm sm:text-base leading-relaxed border-t border-white/5 pt-3 sm:pt-4">
                                            {item.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}

                    {/* Direct WhatsApp Question Banner */}
                    <div className="mt-8 bg-gradient-to-br from-[#25D366]/10 via-surface/60 to-surface/60 border border-[#25D366]/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-start">
                        <div className="space-y-1">
                            <h3 className="text-lg sm:text-xl font-bold text-white">
                                {isRTL ? 'יש לכם שאלה נוספת או בקשה מיוחדת?' : 'Have another question or special request?'}
                            </h3>
                            <p className="text-sm text-gray-300">
                                {isRTL ? 'כיסא תינוק, איסוף בכמה נקודות או קבוצה גדולה — אנחנו זמינים 24/7.' : 'Baby seat, multiple stops, or large group — we reply 24/7.'}
                            </p>
                        </div>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                                sendGAEvent({
                                    event: 'whatsapp_click',
                                    cta_location: 'faq_banner',
                                    page_language: lang
                                })
                            }
                            className="bg-[#25D366] hover:bg-[#20bd5a] text-[#050505] font-extrabold px-6 py-3.5 rounded-2xl text-sm sm:text-base flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto shadow-[0_0_20px_rgba(37,211,102,0.25)] transition-all active:scale-[0.99]"
                        >
                            <WhatsAppIcon className="w-5 h-5 shrink-0" />
                            <span>{isRTL ? 'שאלו אותנו בוואטסאפ — מענה מיידי' : 'Ask on WhatsApp — Instant Reply'}</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
