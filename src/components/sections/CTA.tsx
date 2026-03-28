"use client";

import { Mail, Phone, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTA() {
    return (
        <section id="contact" className="py-24 px-6 bg-foreground relative overflow-hidden">
            {/* Dynamic Background Glows */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto max-w-4xl text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-6xl font-extrabold mb-12 text-background tracking-tight"
                >
                    Let&apos;s Build a Shopify Store That Generates <span className="text-gradient">Real Revenue</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col sm:flex-row justify-center gap-6 mb-16"
                >
                    <a href="mailto:shumailvk18@gmail.com" className="inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-background/5 border border-background/10 text-background hover:bg-background/10 hover:border-primary/50 transition-all hover:-translate-y-1">
                        <Mail className="w-5 h-5 text-primary" />
                        <span className="font-medium text-lg">shumailvk18@gmail.com</span>
                    </a>
                    <a href="https://wa.me/923150561531" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-background/5 border border-background/10 text-background hover:bg-background/10 hover:border-primary/50 transition-all hover:-translate-y-1">
                        <Phone className="w-5 h-5 text-primary" />
                        <span className="font-medium text-lg">+92 315 0561531</span>
                    </a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <p className="text-xl text-background/60 mb-8 max-w-xl mx-auto">
                        Ready to scale? Hire me directly on Upwork for a streamlined, secure project launch.
                    </p>
                    <a href="https://www.upwork.com/freelancers/~015ce8d38a1d3a9ffd?mp_source=share" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground px-10 py-5 text-xl font-bold hover:bg-[#7A9F35] transition-all hover:scale-105 shadow-[0_10px_40px_-10px_rgba(149,191,71,0.6)]">
                        Hire Me on Upwork <ExternalLink className="w-5 h-5" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
