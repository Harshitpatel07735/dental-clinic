"use client";

import { motion } from "framer-motion";
import { Star, Quote, ChevronRight, Sparkles, UserCheck, Heart } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";

export default function TestimonialsPage() {
    return (
        <div className="pt-32">
            <SectionWrapper className="bg-background pb-0" noPadding>
                <div className="text-center mb-24 px-4 overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-secondary/20 bg-secondary/5 mb-10"
                    >
                        <Sparkles size={18} className="text-secondary" />
                        <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">The Elite Voice</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-8xl lg:text-9xl font-heading font-black text-accent leading-[0.9] mb-12">
                        Patient <br />
                        <span className="italic font-serif text-primary">Elegance.</span>
                    </h1>
                </div>
            </SectionWrapper>

            {/* Testimonial Feed */}
            <SectionWrapper className="bg-background pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {testimonials.map((t, i) => (
                        <AnimatedItem key={t.name} delay={i * 0.1}>
                            <div className="p-12 rounded-[4rem] bg-white border border-accent/5 hover:border-secondary/30 transition-all duration-500 hover:shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />

                                <div className="flex items-center justify-between mb-10 relative z-10">
                                    <div className="flex gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={16} className="fill-secondary text-secondary" />
                                        ))}
                                    </div>
                                    <Quote size={32} className="text-accent/5" />
                                </div>

                                <p className="text-2xl font-serif italic font-light text-accent leading-relaxed mb-12 relative z-10">
                                    &ldquo;{t.quote}&rdquo;
                                </p>

                                <div className="flex items-center gap-6 pt-8 border-t border-accent/5 relative z-10">
                                    <div className="w-16 h-16 rounded-full border-2 border-secondary/20 p-1">
                                        <img src={t.image} alt={t.name} className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-heading font-black text-xl text-accent tracking-tighter">{t.name}</h4>
                                        <p className="text-[10px] uppercase tracking-widest text-secondary font-bold">{t.treatment}</p>
                                    </div>
                                    <div className="ml-auto flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-success">
                                        <UserCheck size={14} />
                                        Verified Elite Patient
                                    </div>
                                </div>
                            </div>
                        </AnimatedItem>
                    ))}
                </div>
            </SectionWrapper>

            {/* Stats/Badges Section */}
            <SectionWrapper className="bg-accent overflow-hidden">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                    {[
                        { label: "Successful Procedures", val: "15k+" },
                        { label: "Elite Members", val: "2.5k" },
                        { label: "Years of Artistry", val: "15" },
                        { label: "Google Rating", val: "4.9/5" },
                    ].map((stat, i) => (
                        <div key={stat.label}>
                            <h3 className="text-primary font-heading font-black text-4xl md:text-6xl mb-2">{stat.val}</h3>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
}
