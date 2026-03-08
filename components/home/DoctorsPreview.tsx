"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, Award, GraduationCap } from "lucide-react";
import { doctors } from "@/data/doctors";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";

export default function DoctorsPreview() {
    return (
        <SectionWrapper className="bg-white border-y border-primary/5">
            <SectionHeading
                badge="The Advisory Board"
                title="World-Class Masters"
                subtitle="Guided by clinical excellence and an obsession with aesthetic perfection, our specialists are leaders in their respective fields."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {doctors.slice(0, 3).map((dr, i) => (
                    <AnimatedItem key={dr.slug} delay={i * 0.1}>
                        <div className="group relative flex flex-col h-full">
                            {/* Cinematic Image Container */}
                            <div className="relative aspect-[3/4] overflow-hidden rounded-[3rem] bg-[#90E0EF]/10 mb-8 shadow-2xl shadow-primary/5">
                                <img
                                    src={dr.image}
                                    alt={dr.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                />
                                {/* Bottom Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0077B6]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Hover Meta Info */}
                                <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <div className="glass-dark p-4 rounded-2xl flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <Star size={14} className="text-secondary fill-secondary" />
                                            <span className="text-xs text-white font-bold">4.9/5 Rating</span>
                                        </div>
                                        <Award size={18} className="text-secondary" />
                                    </div>
                                </div>
                            </div>

                            {/* Info Section */}
                            <div className="px-2">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0077B6] mb-2 block">
                                    {dr.specialization}
                                </span>
                                <h3 className="font-heading font-black text-3xl text-foreground mb-3 group-hover:accent-text transition-all tracking-tight">
                                    {dr.name}
                                </h3>
                                <p className="text-gray-400 text-sm font-light leading-relaxed mb-6 line-clamp-2 italic">
                                    &ldquo;{dr.shortBio.split(".")[0]}.&rdquo;
                                </p>

                                <div className="flex flex-wrap gap-3 mb-8">
                                    {dr.expertise.slice(0, 2).map((q: string) => (
                                        <div key={q} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0077B6]/5 border border-[#0077B6]/10 whitespace-nowrap text-[#0077B6]">
                                            <GraduationCap size={12} className="text-[#0077B6]" />
                                            <span className="text-[9px] font-bold uppercase tracking-tighter">{q}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href={`/doctors/${dr.slug}`}
                                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0077B6] hover:text-secondary-foreground transition-all"
                                >
                                    View Full Profile
                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </AnimatedItem>
                ))}
            </div>

            <div className="mt-24 text-center">
                <Link
                    href="/doctors"
                    className="group relative inline-flex items-center gap-4 px-12 py-5 rounded-full border-2 border-[#0077B6] text-[#0077B6] font-black uppercase tracking-widest text-xs overflow-hidden transition-all hover:bg-[#0077B6] hover:text-white"
                >
                    <div className="absolute inset-x-0 bottom-0 h-0 bg-[#0077B6] group-hover:h-full transition-all duration-300" />
                    <span className="relative z-10">Meet the Full Panel</span>
                </Link>
            </div>
        </SectionWrapper>
    );
}
