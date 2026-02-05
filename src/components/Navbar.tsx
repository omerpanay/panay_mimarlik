"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const navItems = [
    { href: "/hakkimda", label: "Hakkımda", isPage: true },
    { href: "#hakkimizda", label: "Hakkımızda", isPage: false },
    { href: "#projeler", label: "Projeler", isPage: false },
    { href: "#hizmetler", label: "Hizmetler", isPage: false },
    { href: "#iletisim", label: "İletişim", isPage: false },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-[#0a0a0a] shadow-lg"
                    : "bg-transparent"
            )}
        >
            <nav className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="group flex items-center gap-3">
                        <span className="font-serif text-2xl font-semibold tracking-tight text-white">
                            PANAY
                        </span>
                        <span className="hidden sm:block h-6 w-px bg-[#c9a227]" />
                        <span className="hidden sm:block text-sm font-light tracking-widest text-white/70 uppercase">
                            Mimarlık
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <li key={item.href}>
                                {item.isPage ? (
                                    <Link
                                        href={item.href}
                                        className="relative text-sm font-medium text-white/80 hover:text-white transition-colors duration-300 group"
                                    >
                                        {item.label}
                                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#c9a227] transition-all duration-300 group-hover:w-full" />
                                    </Link>
                                ) : (
                                    <a
                                        href={item.href}
                                        className="relative text-sm font-medium text-white/80 hover:text-white transition-colors duration-300 group"
                                    >
                                        {item.label}
                                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#c9a227] transition-all duration-300 group-hover:w-full" />
                                    </a>
                                )}
                            </li>
                        ))}
                        <li>
                            <a
                                href="#iletisim"
                                className="px-6 py-2.5 text-sm font-medium text-[#0a0a0a] bg-[#c9a227] hover:bg-[#b8922a] transition-colors duration-300"
                            >
                                Teklif Al
                            </a>
                        </li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 text-white"
                        aria-label="Menüyü aç/kapat"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden bg-[#0a0a0a] border-t border-white/10"
                    >
                        <ul className="flex flex-col py-4 px-6">
                            {navItems.map((item) => (
                                <li key={item.href}>
                                    {item.isPage ? (
                                        <Link
                                            href={item.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block py-3 text-lg text-white/80 hover:text-white transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    ) : (
                                        <a
                                            href={item.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block py-3 text-lg text-white/80 hover:text-white transition-colors"
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                </li>
                            ))}
                            <li className="pt-4">
                                <a
                                    href="#iletisim"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block w-full py-3 text-center text-[#0a0a0a] bg-[#c9a227]"
                                >
                                    Teklif Al
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
