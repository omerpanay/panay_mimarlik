"use client";

import { motion } from "framer-motion";
import { Award, Building2, Users } from "lucide-react";

const stats = [
    { icon: Building2, value: "150+", label: "Tamamlanan Proje" },
    { icon: Users, value: "20+", label: "Yıllık Deneyim" },
    { icon: Award, value: "35+", label: "Ödül" },
];

export default function About() {
    return (
        <section
            id="hakkimizda"
            className="relative py-32 bg-[#fafafa] overflow-hidden"
        >
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-[#0a0a0a]/[0.02]" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <span className="text-sm font-medium tracking-[0.3em] uppercase text-[#c9a227]">
                        Hakkımızda
                    </span>
                    <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-[#0a0a0a]">
                        Vizyoner Tasarım,
                        <br />
                        <span className="text-[#737373]">Sağlam İnşa</span>
                    </h2>
                </motion.div>

                {/* Asymmetric Layout - 70/30 Split */}
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Image Section - 70% */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-7 relative"
                    >
                        <div className="relative aspect-[4/3] overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
                                alt="Panay Mimarlık projesi"
                                className="w-full h-full object-cover"
                            />
                            {/* Gold Corner Accent */}
                            <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#c9a227]" />
                        </div>

                        {/* Overlapping Stats Box */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="absolute -bottom-12 left-8 right-8 lg:left-12 lg:right-auto lg:w-96 bg-[#0a0a0a] p-8"
                        >
                            <div className="grid grid-cols-3 gap-6">
                                {stats.map((stat, index) => (
                                    <div key={index} className="text-center">
                                        <stat.icon className="w-5 h-5 mx-auto mb-2 text-[#c9a227]" />
                                        <p className="font-serif text-2xl font-semibold text-white">
                                            {stat.value}
                                        </p>
                                        <p className="mt-1 text-xs text-white/60">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Content Section - 30% */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:col-span-5 lg:pt-12"
                    >
                        <div className="space-y-6">
                            <p className="text-lg leading-relaxed text-[#737373]">
                                <span className="text-[#0a0a0a] font-medium">
                                    Panay Mimarlık
                                </span>{" "}
                                olarak 2004 yılından bu yana mimari tasarım ve inşaat sektöründe
                                faaliyet gösteriyoruz. Vizyoner yaklaşımımız ve mühendislik
                                uzmanlığımızla, her projede mükemmelliği hedefliyoruz.
                            </p>
                            <p className="text-lg leading-relaxed text-[#737373]">
                                Villa projelerinden kentsel dönüşüm çalışmalarına, tarihi
                                restorasyon projelerinden modern ticari yapılara kadar geniş
                                bir yelpazede hizmet sunuyoruz.
                            </p>
                            <p className="text-lg leading-relaxed text-[#737373]">
                                Müşterilerimizin hayallerini gerçeğe dönüştürürken,
                                sürdürülebilirlik ve estetik değerleri ön planda tutuyoruz.
                            </p>

                            {/* CTA */}
                            <div className="pt-6">
                                <a
                                    href="#iletisim"
                                    className="inline-flex items-center gap-2 text-sm font-medium tracking-wider uppercase text-[#0a0a0a] border-b-2 border-[#c9a227] pb-1 hover:border-[#0a0a0a] transition-colors duration-300"
                                >
                                    Bizimle Tanışın
                                    <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
