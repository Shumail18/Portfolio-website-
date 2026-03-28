"use client";

import { motion } from "framer-motion";
import { ExternalLink, Eye, Globe } from "lucide-react";
import Image from "next/image";

const works = [
    {
        name: "Pura Vida Bracelets",
        niche: "Jewelry & Accessories",
        caption: "Lifestyle accessories store with strong branding and conversion-focused UX.",
        image: "/showcase-puravida.png",
        url: "https://www.puravidabracelets.com/",
        mockupColor: "from-cyan-100 to-pink-50"
    },
    {
        name: "WP Standard",
        niche: "Premium Leather Goods",
        caption: "Premium leather goods store designed for clean navigation and high-end presentation.",
        image: "/showcase-wpstandard.png",
        url: "https://wpstandard.com/",
        mockupColor: "from-stone-200 to-stone-100"
    },
    {
        name: "Press London",
        niche: "Health & Wellness",
        caption: "High-performance eCommerce layout optimized for fast scaling and seamless user journeys.",
        image: "/showcase-presslondon.png",
        url: "https://press-london.com/",
        mockupColor: "from-emerald-50 to-green-100"
    }
];

export default function LiveWorkShowcase() {
    return (
        <section className="py-24 px-6 bg-foreground/5" id="showcase">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-primary mb-6 font-medium text-sm border-primary/20">
                        <Eye className="w-4 h-4" />
                        <span>Featured Work</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
                        Premium Shopify <span className="text-gradient">Store Showcase</span>
                    </h2>
                    <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
                        Highlighting real, high-converting stores built with premium aesthetics and engineered for maximum growth.
                    </p>
                </motion.div>

                <div className="space-y-24">
                    {works.map((work, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className={`flex flex-col lg:flex-row gap-12 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
                        >
                            {/* Text Content */}
                            <div className="w-full lg:w-1/3">
                                <div className="inline-block px-3 py-1 rounded-md bg-foreground/10 text-xs font-bold uppercase tracking-wider mb-4">
                                    {work.niche}
                                </div>
                                <h3 className="text-3xl font-extrabold mb-4">
                                    <a href={work.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-2">
                                        {work.name}
                                    </a>
                                </h3>

                                <p className="text-foreground/80 font-medium mb-8 leading-relaxed text-lg">
                                    {work.caption}
                                </p>

                                <a href={work.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-primary group">
                                    Visit Live Store <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </a>
                            </div>

                            {/* Visual Mockup Area - CSS Based instead of images */}
                            <div className="w-full lg:w-2/3 relative">
                                <div className={`aspect-video w-full rounded-2xl bg-gradient-to-br ${work.mockupColor} shadow-2xl border border-foreground/10 overflow-hidden relative flex items-center justify-center p-8 group`}>

                                    {/* Fake Browser Window */}
                                    <div className="w-full h-full rounded-xl shadow-lg border overflow-hidden flex flex-col transition-transform duration-500 group-hover:scale-[1.02] bg-white border-foreground/10">

                                        {/* Browser Toolbar */}
                                        <div className="h-8 w-full border-b flex items-center px-4 gap-2 border-foreground/5 bg-slate-50">
                                            <div className="flex gap-1.5">
                                                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                                <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                                                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                                            </div>
                                            <div className="mx-auto h-4 w-1/2 rounded text-[10px] flex items-center justify-center font-medium bg-white text-slate-400 border border-slate-200 shadow-sm overflow-hidden whitespace-nowrap px-2">
                                                <Globe className="w-2.5 h-2.5 mr-1 inline-block" /> {new URL(work.url).hostname}
                                            </div>
                                        </div>

                                        {/* Captured Store Image */}
                                        <div className="flex-1 relative w-full h-full bg-slate-100">
                                            <Image
                                                src={work.image}
                                                alt={`${work.name} Website`}
                                                fill
                                                className="object-cover object-top"
                                                sizes="(max-width: 768px) 100vw, 66vw"
                                            />
                                        </div>

                                    </div>

                                    {/* Floating Mobile Mockup */}
                                    <div className="absolute -right-2 md:-right-6 -bottom-4 md:-bottom-6 w-24 md:w-48 aspect-[9/19] rounded-[2rem] shadow-2xl border-4 overflow-hidden z-10 transition-transform duration-700 delay-100 group-hover:-translate-y-4 group-hover:-translate-x-4 bg-white border-white flex flex-col">
                                        {/* Camera Notch Area */}
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-4 bg-white rounded-b-xl z-20 flex justify-center pt-1">
                                            <div className="w-1/2 h-1 bg-foreground/10 rounded-full" />
                                        </div>
                                        <div className="relative w-full h-full bg-slate-50 flex-1">
                                            <Image
                                                src={work.image}
                                                alt={`${work.name} Mobile`}
                                                fill
                                                className="object-cover object-left-top"
                                                sizes="(max-width: 768px) 33vw, 20vw"
                                            />
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
