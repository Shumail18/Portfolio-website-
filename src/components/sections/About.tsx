"use client";

import { Target, TrendingUp, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
    return (
        <section id="about" className="py-24 px-6 bg-foreground/5 overflow-hidden">
            <div className="container mx-auto max-w-6xl">
                <div className="flex flex-col md:flex-row gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/2"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
                            Hi, I&apos;m Shumail Siddique.
                        </h2>
                        <p className="text-xl text-foreground/80 mb-6 leading-relaxed">
                            A full-time Shopify Dropshipping expert with a proven track record of launching <span className="text-primary font-semibold">100+ successful dropshipping stores</span> across multiple niches.
                        </p>
                        <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                            I don&apos;t just build websites; I build businesses. Many of my clients now generate six-figure revenues and beyond. My approach is rooted in data, conversion optimization, and long-term sustainability.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex items-start gap-3 p-4 rounded-xl glass-card transition-transform hover:-translate-y-1">
                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                    <TrendingUp className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Revenue-Driven</h4>
                                    <p className="text-sm text-foreground/60">Focus on sustainable growth and sales.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-4 rounded-xl glass-card transition-transform hover:-translate-y-1">
                                <div className="p-2 rounded-lg bg-accent/10 text-accent">
                                    <Target className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Conversion-Optimized</h4>
                                    <p className="text-sm text-foreground/60">Every element is designed to sell.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-4 rounded-xl glass-card transition-transform hover:-translate-y-1">
                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                    <Zap className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Beginner-Friendly</h4>
                                    <p className="text-sm text-foreground/60">Step-by-step guidance for new owners.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full md:w-1/2 relative"
                    >
                        <div className="aspect-square max-w-md mx-auto rounded-3xl overflow-hidden bg-gradient-to-tr from-primary to-accent border border-foreground/10 flex items-center justify-center relative shadow-[0_20px_50px_rgba(0,128,96,0.2)]">
                            <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-background/90 to-transparent" />
                            <div className="text-center z-10 p-8 glass-card rounded-2xl mx-8 shadow-2xl">
                                <p className="text-sm font-medium text-primary tracking-widest uppercase mb-2">The Result</p>
                                <h3 className="text-6xl font-extrabold mb-2 text-foreground">100+</h3>
                                <p className="text-foreground/70 font-medium text-lg">Stores Launched</p>
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/30 rounded-full blur-3xl -z-10" />
                        <div className="absolute top-10 -left-6 w-32 h-32 bg-primary/30 rounded-full blur-[80px] -z-10" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
