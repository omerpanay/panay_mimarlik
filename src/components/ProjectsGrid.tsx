"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
    {
        id: 1,
        title: "Ataşehir Rezidans",
        category: "Konut",
        image:
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
        size: "large",
    },
    {
        id: 2,
        title: "Kadıköy İş Merkezi",
        category: "Ticari",
        image:
            "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=2010&auto=format&fit=crop",
        size: "small",
    },
    {
        id: 3,
        title: "Beykoz Villa Projesi",
        category: "Villa",
        image:
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
        size: "small",
    },
    {
        id: 4,
        title: "Tarihi Han Restorasyonu",
        category: "Restorasyon",
        image:
            "https://images.unsplash.com/photo-1555636222-cae831e670b3?q=80&w=2077&auto=format&fit=crop",
        size: "medium",
    },
    {
        id: 5,
        title: "Üsküdar Kentsel Dönüşüm",
        category: "Kentsel Dönüşüm",
        image:
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
        size: "medium",
    },
    {
        id: 6,
        title: "Bebek Sahil Villası",
        category: "Villa",
        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
        size: "large",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.4, 0, 0.2, 1],
        },
    },
};

export default function ProjectsGrid() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    return (
        <section id="projeler" className="py-32 bg-[#0a0a0a]">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
                >
                    <div>
                        <span className="text-sm font-medium tracking-[0.3em] uppercase text-[#c9a227]">
                            Portföy
                        </span>
                        <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
                            Seçkin
                            <br />
                            <span className="text-[#737373]">Projelerimiz</span>
                        </h2>
                    </div>
                    <p className="max-w-md text-[#a3a3a3]">
                        Villa, ticari yapı, kentsel dönüşüm ve restorasyon projelerimizden
                        örnekler.
                    </p>
                </motion.div>

                {/* Masonry Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            variants={itemVariants}
                            onMouseEnter={() => setHoveredId(project.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            className={`relative overflow-hidden cursor-pointer group ${project.size === "large"
                                ? "md:col-span-2 lg:col-span-2 aspect-[16/9]"
                                : project.size === "medium"
                                    ? "aspect-[4/3]"
                                    : "aspect-square"
                                }`}
                        >
                            {/* Image */}
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div
                                className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500 ${hoveredId === project.id ? "opacity-100" : "opacity-0"
                                    }`}
                            />

                            {/* Content */}
                            <div
                                className={`absolute inset-0 flex flex-col justify-end p-6 transition-all duration-500 ${hoveredId === project.id
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-4"
                                    }`}
                            >
                                <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#c9a227]">
                                    {project.category}
                                </span>
                                <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                                    {project.title}
                                </h3>
                                <div className="mt-4 w-12 h-px bg-[#c9a227]" />
                            </div>

                            {/* Corner Accent on Hover */}
                            <div
                                className={`absolute bottom-0 right-0 w-16 h-16 bg-[#c9a227] transition-all duration-500 ${hoveredId === project.id
                                    ? "scale-100 opacity-100"
                                    : "scale-0 opacity-0"
                                    }`}
                            />
                        </motion.div>
                    ))}
                </motion.div>

                {/* View All CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-16 text-center"
                >
                    <a
                        href="#"
                        className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium tracking-wider uppercase text-white border border-white/30 hover:border-[#c9a227] hover:text-[#c9a227] transition-all duration-300"
                    >
                        Tüm Projeleri Gör
                        <span aria-hidden="true">→</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
