"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, Ruler, Building, RefreshCw, Landmark } from "lucide-react";

const services = [
    {
        id: 1,
        icon: Ruler,
        title: "Mimari Tasarım",
        description:
            "Konsept geliştirmeden uygulama projelerine, 3D modelleme ve görselleştirmeden iç mimari tasarıma kadar tüm mimari hizmetler. Her proje, müşterimizin vizyonu ve ihtiyaçlarına özel olarak tasarlanır.",
        features: [
            "Konsept ve Şematik Tasarım",
            "Uygulama Projeleri",
            "3D Görselleştirme",
            "İç Mimari Tasarım",
        ],
    },
    {
        id: 2,
        icon: Building,
        title: "İnşaat & Müteahhitlik",
        description:
            "Anahtar teslim inşaat projelerinde güvenilir çözümler sunuyoruz. Temel atımından son rötuşlara kadar tüm süreçleri profesyonel ekibimizle yönetiyoruz.",
        features: [
            "Anahtar Teslim Projeler",
            "Proje Yönetimi",
            "Kalite Kontrol",
            "Zamanında Teslimat",
        ],
    },
    {
        id: 3,
        icon: RefreshCw,
        title: "Kentsel Dönüşüm",
        description:
            "Riskli alan ve yapılarda kentsel dönüşüm projelerini başından sonuna kadar yönetiyoruz. Hukuki süreçlerden yapı denetimine, finansman danışmanlığından yeniden yapılandırmaya kadar kapsamlı hizmet.",
        features: [
            "Risk Analizi",
            "Hukuki Danışmanlık",
            "Finansman Desteği",
            "Yeniden Yapılandırma",
        ],
    },
    {
        id: 4,
        icon: Landmark,
        title: "Restorasyon",
        description:
            "Tarihi yapıların özgün dokusunu koruyarak yenilenmesi konusunda uzman ekibimizle hizmet veriyoruz. Koruma kurulu süreçlerinden restorasyon uygulamalarına kadar tüm aşamalarda yanınızdayız.",
        features: [
            "Tarihi Yapı Analizi",
            "Koruma Kurulu Süreçleri",
            "Özgün Malzeme Kullanımı",
            "Rölöve ve Restitüsyon",
        ],
    },
];

export default function Services() {
    const [openId, setOpenId] = useState<number | null>(1);

    const toggleAccordion = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section id="hizmetler" className="py-32 bg-[#fafafa]">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left Column - Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="lg:sticky lg:top-32 lg:self-start"
                    >
                        <span className="text-sm font-medium tracking-[0.3em] uppercase text-[#c9a227]">
                            Hizmetlerimiz
                        </span>
                        <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-[#0a0a0a]">
                            Kapsamlı
                            <br />
                            <span className="text-[#737373]">Çözümler</span>
                        </h2>
                        <p className="mt-6 text-lg text-[#737373] max-w-md">
                            Mimari tasarımdan inşaata, kentsel dönüşümden restorasyona kadar
                            tüm ihtiyaçlarınız için tek adres.
                        </p>

                        {/* Decorative Element */}
                        <div className="mt-12 hidden lg:block">
                            <div className="w-24 h-px bg-[#c9a227]" />
                            <div className="mt-8 grid grid-cols-2 gap-4">
                                <div className="p-6 bg-[#0a0a0a]">
                                    <p className="font-serif text-3xl font-semibold text-white">
                                        150+
                                    </p>
                                    <p className="mt-1 text-sm text-white/60">Proje</p>
                                </div>
                                <div className="p-6 bg-[#0a0a0a]">
                                    <p className="font-serif text-3xl font-semibold text-[#c9a227]">
                                        %100
                                    </p>
                                    <p className="mt-1 text-sm text-white/60">Memnuniyet</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column - Accordion */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-4"
                    >
                        {services.map((service) => (
                            <div
                                key={service.id}
                                className="border border-[#e5e5e5] bg-white overflow-hidden"
                            >
                                {/* Accordion Header */}
                                <button
                                    onClick={() => toggleAccordion(service.id)}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-[#fafafa] transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 flex items-center justify-center bg-[#0a0a0a]">
                                            <service.icon className="w-5 h-5 text-[#c9a227]" />
                                        </div>
                                        <span className="font-serif text-xl font-medium text-[#0a0a0a]">
                                            {service.title}
                                        </span>
                                    </div>
                                    <ChevronDown
                                        className={`w-5 h-5 text-[#737373] transition-transform duration-300 ${openId === service.id ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                {/* Accordion Content */}
                                <motion.div
                                    initial={false}
                                    animate={{
                                        height: openId === service.id ? "auto" : 0,
                                        opacity: openId === service.id ? 1 : 0,
                                    }}
                                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                                    className="overflow-hidden"
                                >
                                    <div className="px-6 pb-6 pt-2">
                                        <p className="text-[#737373] leading-relaxed">
                                            {service.description}
                                        </p>
                                        <ul className="mt-6 grid grid-cols-2 gap-3">
                                            {service.features.map((feature, index) => (
                                                <li
                                                    key={index}
                                                    className="flex items-center gap-2 text-sm text-[#0a0a0a]"
                                                >
                                                    <span className="w-1.5 h-1.5 bg-[#c9a227]" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                        <a
                                            href="#iletisim"
                                            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#c9a227] hover:text-[#b8922a] transition-colors"
                                        >
                                            Detaylı Bilgi
                                            <span aria-hidden="true">→</span>
                                        </a>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
