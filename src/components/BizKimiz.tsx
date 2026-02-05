"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function BizKimiz() {
    return (
        <section id="bizkimiz" className="py-24 lg:py-32 bg-[#0a0a0a]">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="relative order-2 lg:order-1"
                    >
                        <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 overflow-hidden">
                            <Image
                                src="/panay.webp"
                                alt="Ömer Panay - Panay Mimarlık Kurucusu"
                                fill
                                className="object-cover"
                            />
                            {/* Gold Corner Accent */}
                            <div className="absolute bottom-0 right-0 w-24 h-24 bg-[#c9a227]" />
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="order-1 lg:order-2"
                    >
                        <span className="text-sm font-medium tracking-[0.3em] uppercase text-[#c9a227]">
                            Kurucu
                        </span>
                        <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
                            Biz Kimiz?
                        </h2>
                        <div className="mt-8 space-y-6">
                            <p className="text-lg leading-relaxed text-[#a3a3a3]">
                                <span className="text-white font-medium">Ömer Panay</span>{" "}
                                liderliğinde 2004 yılından bu yana mimarlık ve inşaat sektöründe
                                faaliyet gösteriyoruz.
                            </p>
                            <p className="text-lg leading-relaxed text-[#a3a3a3]">
                                Vizyoner tasarım anlayışımız ve mühendislik uzmanlığımızla, her
                                projede mükemmelliği hedefliyoruz. Konut projelerinden ticari
                                yapılara, kentsel dönüşümden restorasyona kadar geniş bir
                                yelpazede projeler gerçekleştirdik.
                            </p>
                            <p className="text-lg leading-relaxed text-[#a3a3a3]">
                                Müşteri memnuniyeti odaklı yaklaşımımız ve kaliteden ödün
                                vermeden zamanında teslimat ilkemizle sektörde güvenilir bir
                                isim olduk.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="mt-12 grid grid-cols-3 gap-6">
                            <div className="text-center lg:text-left">
                                <p className="font-serif text-4xl font-semibold text-[#c9a227]">
                                    20+
                                </p>
                                <p className="mt-1 text-sm text-[#737373]">Yıllık Deneyim</p>
                            </div>
                            <div className="text-center lg:text-left">
                                <p className="font-serif text-4xl font-semibold text-[#c9a227]">
                                    150+
                                </p>
                                <p className="mt-1 text-sm text-[#737373]">Proje</p>
                            </div>
                            <div className="text-center lg:text-left">
                                <p className="font-serif text-4xl font-semibold text-[#c9a227]">
                                    %100
                                </p>
                                <p className="mt-1 text-sm text-[#737373]">Memnuniyet</p>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="mt-10 flex flex-col sm:flex-row gap-4">
                            <a
                                href="https://wa.me/905466149567?text=Merhaba%20Ömer%20Bey,%20sizinle%20görüşmek%20istiyorum."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 text-center text-sm font-medium tracking-wider uppercase text-[#0a0a0a] bg-[#c9a227] hover:bg-[#b8922a] transition-colors"
                            >
                                WhatsApp İletişim
                            </a>
                            <a
                                href="tel:+905466149567"
                                className="px-8 py-4 text-center text-sm font-medium tracking-wider uppercase text-white border border-white/30 hover:border-white transition-colors"
                            >
                                0546 614 95 67
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
