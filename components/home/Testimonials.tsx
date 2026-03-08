"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Quote, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading, SectionWrapper } from "@/components/shared/SectionComponents";

export default function Testimonials() {
    return (
        <SectionWrapper className="bg-accent overflow-hidden">
            <SectionHeading
                light
                badge="The DentGlow Experience"
                title="Voice of Excellence"
                subtitle="Hear from our distinguished patients who have transformed their lives through our elite medical services."
            />

            {/* Cinematic Marquee Scroll */}
            <div className="relative flex flex-col gap-10">
                {/* First Row - Left Scroll */}
                <div className="flex overflow-hidden group">
                    <motion.div
                        animate={{ x: [0, -1000] }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        className="flex gap-8 whitespace-nowrap"
                    >
                        {[...testimonials, ...testimonials].map((t, i) => (
                            <TestimonialCard key={`${t.name}-${i}`} t={t} />
                        ))}
                    </motion.div>
                </div>

                {/* Second Row - Right Scroll */}
                <div className="flex overflow-hidden group">
                    <motion.div
                        animate={{ x: [-1000, 0] }}
                        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                        className="flex gap-8 whitespace-nowrap"
                    >
                        {[...testimonials, ...testimonials].map((t, i) => (
                            <TestimonialCard key={`${t.name}-${i}`} t={t} />
                        ))}
                    </motion.div>
                </div>

                {/* Glass Overlays for smooth edges */}
                <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-accent to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-accent to-transparent z-10" />
            </div>

            <div className="text-center mt-20">
                <Link
                    href="/testimonials"
                    className="group px-10 py-5 rounded-full border border-white/20 text-white font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-primary transition-all inline-flex items-center gap-4"
                >
                    Explore More Stories
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </SectionWrapper>
    );
}

function TestimonialCard({ t }: { t: any }) {
    return (
        <div className="w-[450px] p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-secondary/40 hover:bg-white/10 transition-all duration-500">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full border-2 border-secondary/20 p-1">
                        <img src={t.image} alt={t.name} className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500" />
                    </div>
                    <div>
                        <h4 className="font-heading font-black text-white text-lg tracking-tight">{t.name}</h4>
                        <p className="text-[10px] uppercase tracking-widest text-secondary">{t.treatment}</p>
                    </div>
                </div>
                <Quote size={28} className="text-secondary/20" />
            </div>

            <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#FFB800] text-[#FFB800]" />
                ))}
            </div>

            <p className="text-white/80 font-light italic leading-relaxed text-lg whitespace-normal line-clamp-3">
                &ldquo;{t.quote}&rdquo;
            </p>
        </div>
    );
}
