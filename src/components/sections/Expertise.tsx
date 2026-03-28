"use client";

import { Code2, PenTool, LayoutTemplate, Link } from 'lucide-react';
import { motion } from 'framer-motion';

const skills = [
    {
        title: "Store Development",
        icon: <Code2 className="w-8 h-8 text-primary" />,
        items: [
            "Complete Dropshipping Store Creation",
            "Custom Theme Development",
            "Necessary App Installations",
            "API Integration",
            "PSD / Figma / Adobe XD to Shopify",
        ],
    },
    {
        title: "Design & Branding",
        icon: <PenTool className="w-8 h-8 text-primary" />,
        items: [
            "Graphics Design (Banners, Sliders)",
            "Logo & Brand Identity",
            "UI/UX Optimization",
            "Product Photography Editing",
            "Content Creation",
        ],
    },
    {
        title: "Operations & Logistics",
        icon: <LayoutTemplate className="w-8 h-8 text-primary" />,
        items: [
            "Product & Supplier Sourcing",
            "Shipping Setup",
            "Payment Gateway Integration",
            "Inventory Management",
            "Order Fulfillment Automation",
        ],
    },
    {
        title: "Marketing & Growth",
        icon: <Link className="w-8 h-8 text-primary" />,
        items: [
            "Social Media Page Creation",
            "MailChimp / Klaviyo Integration",
            "Meta & TikTok Ads Management",
            "SEO Optimization",
            "Email Marketing Campaigns",
        ],
    },
];

export default function Expertise() {
    return (
        <section className="py-24 px-6 bg-foreground/5 border-y border-foreground/10">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Complete <span className="text-gradient">Expertise</span></h2>
                    <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
                        End-to-end execution from the first line of code to the final conversion.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skills.map((skillGroup, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            key={index}
                            className="p-6 rounded-xl bg-background/5 border border-background/10 shadow-lg hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                {skillGroup.icon}
                                <h3 className="text-2xl font-bold text-foreground">{skillGroup.title}</h3>
                            </div>
                            <ul className="space-y-3">
                                {skillGroup.items.map((item, i) => (
                                    <motion.li
                                        whileHover={{ x: 5 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                        key={i}
                                        className="flex items-center gap-3 text-foreground/80 glass-card p-3 rounded-lg hover:bg-primary/5 hover:text-primary transition-colors cursor-default"
                                    >
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                                        <span className="font-medium text-sm">{item}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
