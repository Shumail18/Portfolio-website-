"use client";

import { ArrowRight, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const cases = [
    {
        niche: "Home Decor Brand",
        problem: "Stagnant sales around $10k/month, high customer acquisition cost on Facebook Ads.",
        strategy: "Complete store redesign for better UX, introduced bundle offers, and restructured Meta Ads funnel for broader audience testing.",
        results: [
            { label: "Revenue", value: "$120K", suffix: " in 6 mos" },
            { label: "ROAS", value: "3.2x", suffix: " avg" },
        ]
    },
    {
        niche: "Pet Supplies eCommerce",
        problem: "Poor conversion rate (1.2%) despite high traffic from TikTok organic videos.",
        strategy: "Optimized product pages with trust badges, simplified checkout, and launched retargeting ads.",
        results: [
            { label: "Conv. Rate", value: "4.8%", suffix: "" },
            { label: "Sales Boost", value: "2.5x", suffix: " in 90 days" },
        ]
    },
    {
        niche: "Tech Accessories",
        problem: "Brand new store with no data and low budget. Needed initial traction fast.",
        strategy: "Identified winning product via trend research, built a one-product funnel, and scaled using TikTok Ads.",
        results: [
            { label: "1st Month", value: "$30K", suffix: " rev" },
            { label: "AOV", value: "$65", suffix: " (up 40%)" },
        ]
    }
];

export default function CaseStudies() {
    return (
        <section id="work" className="py-24 px-6 bg-background relative">
            <div className="absolute top-1/2 left-0 w-full h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none -translate-y-1/2" />

            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
                >
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Real Results for <span className="text-gradient">Real Brands</span></h2>
                        <p className="text-xl text-foreground/70">
                            I don&apos;t just build stores; I build businesses. Here&apos;s how I&apos;ve helped others scale.
                        </p>
                    </div>
                    <a href="https://www.upwork.com/freelancers/~015ce8d38a1d3a9ffd?mp_source=share" target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all group">
                        See more on Upwork <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
                    </a>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cases.map((project, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            key={index}
                            className="group glass-card rounded-2xl overflow-hidden hover:border-primary/50 transition-all hover:-translate-y-2 flex flex-col h-full hover:shadow-[0_20px_40px_-15px_rgba(149,191,71,0.15)]"
                        >
                            <div className="p-8 flex-grow">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold mb-6 uppercase tracking-wider">
                                    <TrendingUp className="w-3 h-3 text-primary" />
                                    {project.niche}
                                </div>

                                <h4 className="font-bold text-lg mb-2 text-foreground/90">The Challenge</h4>
                                <p className="text-foreground/70 text-sm mb-6 leading-relaxed">{project.problem}</p>

                                <h4 className="font-bold text-lg mb-2 text-foreground/90">The Strategy</h4>
                                <p className="text-foreground/70 text-sm mb-6 leading-relaxed">{project.strategy}</p>
                            </div>

                            <div className="bg-gradient-to-br from-primary/5 to-accent/5 border-t border-foreground/5 p-8 group-hover:bg-primary/5 transition-colors">
                                <div className="grid grid-cols-2 gap-4">
                                    {project.results.map((res, rIdx) => (
                                        <div key={rIdx}>
                                            <div className="text-3xl font-extrabold text-gradient mb-1">{res.value}</div>
                                            <div className="text-xs text-foreground/60 font-bold uppercase tracking-wider">
                                                {res.label} <span className="lowercase normal-case">{res.suffix}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
