"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp, DollarSign, Activity, Users, MousePointerClick } from "lucide-react";
import { useEffect, useState } from "react";

const Counter = ({ value, prefix = "", suffix = "", duration = 2 }: { value: number, prefix?: string, suffix?: string, duration?: number }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = value;
        const totalFrames = Math.round(duration * 60);
        let frame = 0;

        const counter = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            const currentCount = Math.round(end * (1 - Math.pow(1 - progress, 3))); // easeOutCubic

            setCount(currentCount);

            if (frame === totalFrames) {
                clearInterval(counter);
                setCount(value);
            }
        }, 1000 / 60);

        return () => clearInterval(counter);
    }, [value, duration]);

    // Format large numbers
    const formattedCount = count >= 1000 ? (count / 1000).toFixed(count % 1000 === 0 ? 0 : 1) : count;
    const isK = count >= 1000 ? "K" : "";

    return (
        <span>
            {prefix}{formattedCount}{isK}{suffix}
        </span>
    );
};

export default function AdsResults() {
    return (
        <section className="py-24 px-6 bg-foreground relative overflow-hidden" id="results">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] -z-10 pointer-events-none -translate-x-1/3 translate-y-1/3" />

            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 text-primary mb-6 font-medium text-sm">
                        <Activity className="w-4 h-4" />
                        <span>Proven Performance</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight text-background">
                        Data-Driven <span className="text-gradient">Ad Scaling</span>
                    </h2>
                    <p className="text-xl text-background/70 max-w-2xl mx-auto">
                        I don&apos;t just run ads; I build profitable acquisition systems. Here are aggregated averages from recent campaigns.
                    </p>
                </motion.div>

                {/* Dashboard Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="rounded-2xl border border-background/10 bg-background/5 p-6 md:p-10 backdrop-blur-xl shadow-2xl relative"
                >
                    {/* Dashboard Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 border-b border-background/10 pb-6">
                        <div>
                            <h3 className="text-xl font-bold text-background flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                Live Campaign Performance
                            </h3>
                            <p className="text-sm text-background/60">Last 30 Days aggregated data</p>
                        </div>
                        <div className="flex gap-2">
                            <span className="px-3 py-1.5 rounded-lg bg-background/10 text-background/80 text-sm font-medium border border-background/5">Meta Ads</span>
                            <span className="px-3 py-1.5 rounded-lg bg-background/10 text-background/80 text-sm font-medium border border-background/5">TikTok Ads</span>
                        </div>
                    </div>

                    {/* Metric Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="glass-card rounded-xl p-6 bg-background/5 border-background/10 hover:bg-background/10 transition-colors">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                                    <TrendingUp className="w-5 h-5" />
                                </div>
                                <span className="text-xs font-bold text-primary flex items-center bg-primary/10 px-2 py-1 rounded">
                                    <ArrowUpRight className="w-3 h-3 mr-1" /> 42%
                                </span>
                            </div>
                            <p className="text-background/60 text-sm font-medium mb-1">Average ROAS</p>
                            <h4 className="text-3xl font-extrabold text-background">
                                <Counter value={3.5} suffix="x" />
                            </h4>
                        </div>

                        <div className="glass-card rounded-xl p-6 bg-background/5 border-background/10 hover:bg-background/10 transition-colors">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                                    <DollarSign className="w-5 h-5" />
                                </div>
                                <span className="text-xs font-bold text-primary flex items-center bg-primary/10 px-2 py-1 rounded">
                                    <ArrowUpRight className="w-3 h-3 mr-1" /> 18%
                                </span>
                            </div>
                            <p className="text-background/60 text-sm font-medium mb-1">Total Revenue Generated</p>
                            <h4 className="text-3xl font-extrabold text-background">
                                <Counter value={120000} prefix="$" />+
                            </h4>
                        </div>

                        <div className="glass-card rounded-xl p-6 bg-background/5 border-background/10 hover:bg-background/10 transition-colors">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                                    <MousePointerClick className="w-5 h-5" />
                                </div>
                                <span className="text-xs font-bold text-primary flex items-center bg-primary/10 px-2 py-1 rounded">
                                    <ArrowUpRight className="w-3 h-3 mr-1" /> 1.2%
                                </span>
                            </div>
                            <p className="text-background/60 text-sm font-medium mb-1">Avg. Click-Through Rate</p>
                            <h4 className="text-3xl font-extrabold text-background">
                                <Counter value={5.2} suffix="%" />
                            </h4>
                        </div>

                        <div className="glass-card rounded-xl p-6 bg-background/5 border-background/10 hover:bg-background/10 transition-colors">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                                    <Users className="w-5 h-5" />
                                </div>
                                <span className="text-xs font-bold text-green-400 flex items-center bg-green-400/10 px-2 py-1 rounded">
                                    -24%
                                </span>
                            </div>
                            <p className="text-background/60 text-sm font-medium mb-1">Cost Per Acquisition (CPA)</p>
                            <h4 className="text-3xl font-extrabold text-background">
                                <Counter value={12} prefix="$" />
                            </h4>
                        </div>
                    </div>

                    {/* Fake Chart Area */}
                    <div className="h-48 w-full border border-background/10 rounded-xl bg-background/5 flex items-end gap-2 p-4 pt-12 overflow-hidden relative group">
                        <div className="absolute top-4 left-4 text-sm font-medium text-background/60">Revenue Growth Matrix</div>
                        {[30, 45, 40, 60, 55, 75, 65, 85, 80, 100].map((height, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                whileInView={{ height: `${height}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.4 + (i * 0.1), ease: "easeOut" }}
                                className="flex-1 bg-gradient-to-t from-primary/80 to-accent/80 rounded-t-sm relative group-hover:opacity-100 opacity-80 transition-opacity"
                            >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-background text-foreground text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none w-max font-bold">
                                    + {height}%
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
