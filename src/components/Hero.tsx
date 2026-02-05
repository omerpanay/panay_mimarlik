"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
                {/* Tagline - Massive Typography */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="text-center"
                >
                    {/* Small Label */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="mb-6 text-sm font-medium tracking-[0.3em] uppercase text-[#c9a227]"
                    >
                        Panay Mimarlık & Müteahhitlik
                    </motion.p>

                    {/* Main Headline - Brutalist Massive Text */}
                    <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-semibold leading-[0.9] tracking-tight text-white">
                        Hayalleri
                        <br />
                        <span className="text-[#c9a227]">İnşa</span> Ediyoruz
                    </h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="mt-8 max-w-xl mx-auto text-lg text-white/70 font-light"
                    >
                        20 yılı aşkın deneyimimizle, mimari tasarımdan inşaata kadar tüm
                        süreçlerde yanınızdayız.
                    </motion.p>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.9 }}
                    className="mt-12 flex flex-col sm:flex-row gap-4"
                >
                    <a
                        href="#projeler"
                        className="px-8 py-4 text-sm font-medium tracking-wider uppercase text-[#0a0a0a] bg-[#c9a227] hover:bg-[#b8922a] transition-colors duration-300"
                    >
                        Projelerimiz
                    </a>
                    <a
                        href="#iletisim"
                        className="px-8 py-4 text-sm font-medium tracking-wider uppercase text-white border border-white/30 hover:border-white hover:bg-white/10 transition-all duration-300"
                    >
                        İletişime Geç
                    </a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-2 text-white/50"
                >
                    <span className="text-xs tracking-widest uppercase">Keşfet</span>
                    <ChevronDown size={20} />
                </motion.div>
            </motion.div>

            {/* Decorative Corner Elements */}
            <div className="absolute top-24 left-6 hidden lg:block">
                <div className="w-px h-24 bg-gradient-to-b from-[#c9a227] to-transparent" />
            </div>
            <div className="absolute top-24 right-6 hidden lg:block">
                <div className="w-px h-24 bg-gradient-to-b from-[#c9a227] to-transparent" />
            </div>
        </section>
    );
}
