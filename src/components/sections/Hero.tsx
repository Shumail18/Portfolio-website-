"use client";

import { CheckCircle2 } from 'lucide-react';
import AnimatedHero from '@/components/animations/AnimatedHero';
import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute top-0 right-0 w-full max-w-3xl h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none translate-x-1/2 -translate-y-1/4" />

            <div className="container mx-auto max-w-7xl">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="w-full lg:w-1/2 text-center lg:text-left z-10"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-primary mb-8 font-medium text-sm border-primary/20">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>100+ Successful Shopify Stores Launched</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 text-foreground leading-[1.1] md:leading-[1.1]">
                            Turnkey Shopify Solutions That Generate <span className="text-gradient">Real Revenue</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-foreground/70 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            I build, launch, and scale high-converting Shopify stores — from winning product research to profitable ad campaigns.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <a href="https://www.upwork.com/freelancers/~015ce8d38a1d3a9ffd?mp_source=share" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground px-8 py-4 text-lg font-bold hover:bg-[#7A9F35] transition-all hover:-translate-y-1 shadow-[0_10px_40px_-10px_rgba(149,191,71,0.6)]">
                                Hire Me on Upwork
                            </a>
                            <a href="#work" className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl glass-card px-8 py-4 text-lg font-bold hover:bg-foreground/5 transition-all hover:-translate-y-1">
                                View My Work
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="w-full lg:w-1/2 flex justify-center"
                    >
                        <AnimatedHero />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
