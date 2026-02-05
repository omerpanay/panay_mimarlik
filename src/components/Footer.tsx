"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer id="iletisim" className="bg-[#0a0a0a]">
            {/* CTA Section */}
            <div className="border-b border-white/10">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="grid lg:grid-cols-2 gap-12 items-center"
                    >
                        <div>
                            <span className="text-sm font-medium tracking-[0.3em] uppercase text-[#c9a227]">
                                İletişim
                            </span>
                            <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
                                Projenizi
                                <br />
                                <span className="text-[#737373]">Konuşalım</span>
                            </h2>
                            <p className="mt-6 text-lg text-[#a3a3a3] max-w-md">
                                Hayalinizdeki yapıyı birlikte tasarlayalım. Ücretsiz ön görüşme
                                için bizimle iletişime geçin.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
                            <a
                                href="mailto:omerpanay10@gmail.com"
                                className="group inline-flex items-center justify-center gap-3 px-8 py-5 text-lg font-medium text-[#0a0a0a] bg-[#c9a227] hover:bg-[#b8922a] transition-colors"
                            >
                                <Mail className="w-5 h-5" />
                                Teklif Al
                                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </a>
                            <a
                                href="tel:+905466149567"
                                className="inline-flex items-center justify-center gap-3 px-8 py-5 text-lg font-medium text-white border border-white/30 hover:border-white transition-colors"
                            >
                                <Phone className="w-5 h-5" />
                                Hemen Ara
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Contact Info & Links */}
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3">
                            <span className="font-serif text-2xl font-semibold text-white">
                                PANAY
                            </span>
                            <span className="h-6 w-px bg-[#c9a227]" />
                            <span className="text-sm font-light tracking-widest text-white/70 uppercase">
                                Mimarlık
                            </span>
                        </div>
                        <p className="mt-6 text-[#a3a3a3] max-w-sm">
                            2004'ten bu yana İstanbul'da mimari tasarım ve inşaat alanında
                            kaliteli hizmet sunuyoruz.
                        </p>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-medium tracking-[0.2em] uppercase text-white mb-6">
                            İletişim
                        </h3>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href="mailto:omerpanay10@gmail.com"
                                    className="flex items-center gap-3 text-[#a3a3a3] hover:text-white transition-colors"
                                >
                                    <Mail className="w-4 h-4 text-[#c9a227]" />
                                    omerpanay10@gmail.com
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+905466149567"
                                    className="flex items-center gap-3 text-[#a3a3a3] hover:text-white transition-colors"
                                >
                                    <Phone className="w-4 h-4 text-[#c9a227]" />
                                    0546 614 95 67
                                </a>
                            </li>
                            <li>
                                <span className="flex items-start gap-3 text-[#a3a3a3]">
                                    <MapPin className="w-4 h-4 text-[#c9a227] mt-0.5" />
                                    İstanbul, Türkiye
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-medium tracking-[0.2em] uppercase text-white mb-6">
                            Bağlantılar
                        </h3>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href="#hakkimizda"
                                    className="text-[#a3a3a3] hover:text-white transition-colors"
                                >
                                    Hakkımızda
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#projeler"
                                    className="text-[#a3a3a3] hover:text-white transition-colors"
                                >
                                    Projeler
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#hizmetler"
                                    className="text-[#a3a3a3] hover:text-white transition-colors"
                                >
                                    Hizmetler
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#iletisim"
                                    className="text-[#a3a3a3] hover:text-white transition-colors"
                                >
                                    İletişim
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-[#737373]">
                            © {new Date().getFullYear()} Panay Mimarlık. Tüm hakları
                            saklıdır.
                        </p>
                        <div className="flex items-center gap-6">
                            <a
                                href="#"
                                className="text-sm text-[#737373] hover:text-white transition-colors"
                            >
                                Gizlilik Politikası
                            </a>
                            <a
                                href="#"
                                className="text-sm text-[#737373] hover:text-white transition-colors"
                            >
                                Kullanım Koşulları
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
