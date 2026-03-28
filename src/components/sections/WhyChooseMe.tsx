"use client";

import { ShieldCheck, LineChart, Target, Zap, TrendingUp, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const reasons = [
    { title: "Sustainable Growth Focus", desc: "I prioritize long-term profitability over short-term gimmicks.", icon: <TrendingUp className="w-5 h-5" /> },
    { title: "Beginner-Friendly Guidance", desc: "Step-by-step communication without confusing jargon.", icon: <Zap className="w-5 h-5" /> },
    { title: "Conversion-Optimized Execution", desc: "Every button, color, and layout choice is designed to sell.", icon: <Target className="w-5 h-5" /> },
    { title: "Long-Term Business Strategy", desc: "Building assets that compound in value, not just drop shipping stores.", icon: <ShieldCheck className="w-5 h-5" /> },
    { title: "Data-Driven Decisions", desc: "Scaling decisions are backed by ROAS, CPC, and conversion metrics.", icon: <LineChart className="w-5 h-5" /> },
    { title: "Clear Communication", desc: "Regular updates, transparent reporting, and prompt responses.", icon: <MessageSquare className="w-5 h-5" /> },
];

export default function WhyChooseMe() {
    return (
        <section className="py-24 px-6 bg-background">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Why Choose Me</h2>
                    <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
                        I don&apos;t just hand over a store and disappear. I partner with you to ensure your business thrives.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {reasons.map((reason, index) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            key={index}
                            className="glass-card hover:bg-foreground/5 hover:border-primary/30 p-8 rounded-2xl flex gap-6 transition-all hover:-translate-y-1 group"
                        >
                            <div className="mt-1 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                                {reason.icon}
                            </div>
                            <div>
                                <h4 className="font-bold mb-2">{reason.title}</h4>
                                <p className="text-sm text-foreground/70 leading-relaxed">{reason.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
