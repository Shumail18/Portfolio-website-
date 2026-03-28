"use client";

import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "Founder, Glow Up Skincare",
        text: "Shumail completely transformed our online presence. Our conversion rate jumped from 1.5% to 3.8% within two months of the redesign. His communication was flawless throughout the entire process.",
    },
    {
        name: "David Chen",
        role: "CEO, TechHaven",
        text: "Finding a Shopify developer who actually understands marketing is rare. Shumail built a store that looks premium and runs ads that deliver a 4x ROAS. Best investment we've made.",
    },
    {
        name: "Emma Roberts",
        role: "Owner, Minimalist Home",
        text: "I was struggling to get my first sales. Shumail not only built a stunning store but guided me step-by-step on how to manage it. We hit $10k in our first 30 days!",
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 px-6 bg-foreground/5 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-l-full blur-3xl -z-10" />

            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Client <span className="text-gradient">Success Stories</span></h2>
                    <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
                        Don&apos;t just take my word for it. Here&apos;s what my clients have to say.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((test, idx) => (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: idx * 0.15 }}
                            key={idx}
                            className="glass-card p-8 rounded-2xl hover:border-primary/20 hover:-translate-y-2 transition-all duration-300"
                        >
                            <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10 group-hover:text-primary/20 transition-colors" />
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-primary text-primary drop-shadow-[0_0_8px_rgba(149,191,71,0.5)]" />
                                ))}
                            </div>
                            <p className="text-foreground/80 leading-relaxed mb-8 relative z-10 italic font-medium">&quot;{test.text}&quot;</p>
                            <div>
                                <h4 className="font-bold bg-clip-text text-foreground">{test.name}</h4>
                                <p className="text-sm text-primary font-semibold">{test.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
