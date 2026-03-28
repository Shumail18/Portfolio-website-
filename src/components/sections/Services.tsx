"use client";

import { MonitorSmartphone, Search, TrendingUp, Megaphone, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
    {
        title: "Shopify Store Development",
        description: "Mobile-friendly, high-converting designs with complete store setup and optimized structure.",
        icon: <MonitorSmartphone className="w-6 h-6" />,
    },
    {
        title: "Winning Product Research",
        description: "Deep dive into trend analysis, competitor research, and best-seller identification.",
        icon: <Search className="w-6 h-6" />,
    },
    {
        title: "Conversion Optimization",
        description: "Persuasive product copy, UX improvements, trust badges, and strategic upsells.",
        icon: <TrendingUp className="w-6 h-6" />,
    },
    {
        title: "Facebook & TikTok Ads",
        description: "Data-driven campaigns, rigorous audience testing, and continuous ROAS optimization.",
        icon: <Megaphone className="w-6 h-6" />,
    },
    {
        title: "Scaling & Growth Strategies",
        description: "Proven store scaling frameworks, offer optimization, and backend revenue maximization.",
        icon: <Rocket className="w-6 h-6" />,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 px-6 bg-background">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Core Services</h2>
                    <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
                        Everything you need to launch, optimize, and scale a profitable Shopify brand.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            key={index}
                            className={`p-8 rounded-2xl glass-card hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 group ${index === 4 ? 'md:col-span-2 lg:col-span-1 lg:col-start-2' : ''}`}
                        >
                            <div className="w-14 h-14 rounded-xl relative flex items-center justify-center mb-6 bg-primary/10 text-primary group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-primary-foreground transition-all shadow-inner">
                                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                            <p className="text-foreground/70 leading-relaxed">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
