"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp, ShoppingBag, ArrowUpRight } from "lucide-react";

export default function AnimatedHero() {
    return (
        <div className="relative w-full max-w-lg mx-auto aspect-square md:aspect-[4/3] flex items-center justify-center pointer-events-none">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full" />

            {/* Main Dashboard Card */}
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute w-64 md:w-80 glass-card rounded-2xl p-4 shadow-2xl rounded-xl border border-foreground/10 z-10 bg-background/80"
            >
                <div className="flex items-center justify-between mb-4 border-b border-foreground/10 pb-3">
                    <div className="flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5 text-primary" />
                        <span className="font-bold text-sm">Store Overview</span>
                    </div>
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">Live</span>
                </div>

                <div className="space-y-4">
                    <div>
                        <div className="text-xs text-foreground/60 mb-1">Total Revenue</div>
                        <div className="flex items-end justify-between">
                            <span className="text-2xl font-extrabold">$124,500</span>
                            <span className="text-xs font-bold text-primary flex items-center">
                                <ArrowUpRight className="w-3 h-3" /> 24.5%
                            </span>
                        </div>

                        {/* Animated Chart Bars */}
                        <div className="flex items-end gap-1.5 h-12 mt-3">
                            {[40, 60, 45, 80, 55, 90, 100].map((height, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${height}%` }}
                                    transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                                    className="flex-1 bg-primary rounded-t-sm"
                                    style={{ opacity: 0.3 + (i * 0.1) }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
                initial={{ y: 0, x: -20, opacity: 0 }}
                animate={{
                    y: [-10, 10, -10],
                    opacity: 1
                }}
                transition={{
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.5, delay: 0.8 }
                }}
                className="absolute -left-4 md:-left-12 top-1/4 glass-card p-3 rounded-xl shadow-lg z-20 flex items-center gap-3 bg-background/90"
            >
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-accent" />
                </div>
                <div>
                    <div className="text-xs text-foreground/60">Conversion Rate</div>
                    <div className="font-bold">4.8%</div>
                </div>
            </motion.div>

            <motion.div
                initial={{ y: 0, x: 20, opacity: 0 }}
                animate={{
                    y: [10, -10, 10],
                    opacity: 1
                }}
                transition={{
                    y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 },
                    opacity: { duration: 0.5, delay: 1 }
                }}
                className="absolute -right-4 md:-right-8 bottom-1/4 glass-card p-3 rounded-xl shadow-lg z-20 flex items-center gap-3 bg-background/90"
            >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-primary" />
                </div>
                <div>
                    <div className="text-xs text-foreground/60">ROAS</div>
                    <div className="font-bold">3.5x</div>
                </div>
            </motion.div>
        </div>
    );
}
