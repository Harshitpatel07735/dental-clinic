"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, Award, GraduationCap, Sparkles, UserCheck } from "lucide-react";
import { doctors } from "@/data/doctors";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";

export default function DoctorsPage() {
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
                        <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">The Advisory Board</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-8xl lg:text-9xl font-heading font-black text-accent leading-[0.9] mb-12">
                        Clinical <br />
                        <span className="italic font-serif text-primary">Masters.</span>
                    </h1>
                </div>
            </SectionWrapper>

            <SectionWrapper className="bg-background pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {doctors.map((dr, i) => (
                        <AnimatedItem key={dr.slug} delay={i * 0.1}>
                            <div className="group relative flex flex-col h-full">
                                {/* Cinematic Image Container */}
                                <div className="relative aspect-[3/4] overflow-hidden rounded-[3rem] bg-accent mb-8 shadow-2xl">
                                    <img
                                        src={dr.image}
                                        alt={dr.name}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                        <div className="glass-dark p-4 rounded-2xl flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Star size={14} className="text-secondary fill-secondary" />
                                                <span className="text-xs text-white font-bold">Expert Panel</span>
                                            </div>
                                            <Award size={18} className="text-secondary" />
                                        </div>
                                    </div>
                                </div>

                                {/* Info Section */}
                                <div className="px-2">
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-2 block">
                                        {dr.specialization}
                                    </span>
                                    <h3 className="font-heading font-black text-3xl text-accent mb-3 group-hover:text-primary transition-all tracking-tight leading-none">
                                        {dr.name}
                                    </h3>
                                    <p className="text-sm text-gray-400 font-light leading-relaxed mb-6 line-clamp-2 italic">
                                        {dr.shortBio}
                                    </p>

                                    <div className="flex flex-wrap gap-3 mb-8">
                                        {dr.expertise.slice(0, 2).map((q: string) => (
                                            <div key={q} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/5 border border-accent/10 whitespace-nowrap">
                                                <GraduationCap size={12} className="text-secondary" />
                                                <span className="text-[9px] font-bold text-accent/70 uppercase tracking-tighter">{q}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Link
                                        href={`/doctors/${dr.slug}`}
                                        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-accent group-hover:text-primary transition-colors"
                                    >
                                        In-Depth Profile
                                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </AnimatedItem>
                    ))}
                </div>
            </SectionWrapper>

            {/* Global Accreditation Strip */}
            <SectionWrapper className="bg-accent overflow-hidden">
                <div className="flex flex-col md:flex-row items-center justify-around gap-12 opacity-40 grayscale group hover:grayscale-0 transition-all">
                    {[
                        "Aesthetic Medical Association",
                        "International Dental Board",
                        "Global Skin Health Panel",
                        "Certified Clinical Masters"
                    ].map(label => (
                        <div key={label} className="flex items-center gap-4">
                            <UserCheck size={24} className="text-secondary" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white whitespace-nowrap">{label}</span>
                        </div>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
}
