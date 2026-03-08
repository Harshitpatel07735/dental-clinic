"use client";

import { motion } from "framer-motion";
import { CLINIC } from "@/lib/constants";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";
import { Sparkles, ArrowRight, Instagram, Image as ImageIcon, Video } from "lucide-react";
import Link from "next/link";

export default function GalleryPage() {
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
                        <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">Visual Portfolio</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-8xl lg:text-9xl font-heading font-black text-accent leading-[0.9] mb-12">
                        Artistic <br />
                        <span className="italic font-serif text-primary">Transformations.</span>
                    </h1>
                </div>
            </SectionWrapper>

            {/* Masonry-style Cinema Gallery */}
            <SectionWrapper className="bg-background pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item, i) => (
                        <AnimatedItem key={item} delay={i * 0.1}>
                            <div className={`group relative overflow-hidden rounded-[3rem] bg-accent ${i % 3 === 1 ? 'aspect-[4/5]' : 'aspect-square'}`}>
                                <img
                                    src={`https://images.unsplash.com/photo-${1600000000000 + item * 1000000}?w=800&q=80`}
                                    alt={`Elite Result ${item}`}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-accent/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="absolute bottom-8 left-8 right-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <div className="glass-dark p-6 rounded-3xl flex items-center justify-between">
                                        <div>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-secondary mb-1 block">Procedure Category</span>
                                            <h4 className="text-white font-heading font-black text-lg">Elite Transformation</h4>
                                        </div>
                                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white">
                                            <ArrowRight size={18} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </AnimatedItem>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <a
                        href={CLINIC.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-4 px-12 py-5 rounded-full border-2 border-accent text-accent font-black uppercase tracking-widest text-xs hover:bg-accent hover:text-white transition-all"
                    >
                        <Instagram size={20} />
                        Follow on Instagram
                    </a>
                </div>
            </SectionWrapper>
        </div>
    );
}
