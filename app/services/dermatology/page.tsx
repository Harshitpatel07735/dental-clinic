"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Eye, Waves, Flower2 } from "lucide-react";
import { dermatologyServices } from "@/data/services";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";

export default function DermatologyServicesPage() {
    return (
        <div className="pt-32">
            {/* Cinematic Service Hero */}
            <SectionWrapper className="bg-background pb-0" noPadding>
                <div className="mx-auto max-w-7xl px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-secondary/20 bg-secondary/5 mb-10"
                    >
                        <Sparkles size={18} className="text-secondary" />
                        <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">Derm-Couture Lounge</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-8xl lg:text-9xl font-heading font-black text-accent leading-[0.9] mb-12">
                        Eternal <br />
                        <span className="italic font-serif text-primary">Luminescence.</span>
                    </h1>

                    <p className="text-gray-400 text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-20">
                        Merging medical-grade efficacy with high-fashion skincare. Our dermatology suite
                        delivers transformative results through pharmacological precision and light-therapy.
                    </p>
                </div>
            </SectionWrapper>

            {/* Service Grid - High Gloss Cards */}
            <SectionWrapper className="bg-background">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {dermatologyServices.map((service, i) => (
                        <AnimatedItem key={service.slug} delay={i * 0.1}>
                            <Link
                                href={`/services/dermatology/${service.slug}`}
                                className="group relative flex flex-col h-full p-10 rounded-[3rem] bg-white border border-accent/5 hover:border-secondary/30 transition-all duration-500 hover:shadow-2xl overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/10 transition-colors" />

                                <div className="w-16 h-16 rounded-2xl bg-accent text-white flex items-center justify-center mb-8 group-hover:bg-secondary group-hover:text-primary transition-all duration-500">
                                    <Sparkles size={28} />
                                </div>

                                <h3 className="font-heading font-black text-2xl text-accent mb-4 group-hover:text-primary transition-all tracking-tight leading-none">
                                    {service.title}
                                </h3>

                                <p className="text-sm text-gray-400 font-light leading-relaxed mb-10 line-clamp-3">
                                    {service.shortDescription}
                                </p>

                                <div className="mt-auto pt-8 border-t border-accent/5 flex items-center justify-between">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-accent group-hover:text-secondary transition-colors">
                                        Explore Protocol
                                    </span>
                                    <div className="w-10 h-10 rounded-full border border-accent/5 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                                        <ArrowRight size={18} />
                                    </div>
                                </div>
                            </Link>
                        </AnimatedItem>
                    ))}
                </div>
            </SectionWrapper>

            {/* Elite Tech Strip */}
            <SectionWrapper className="bg-accent overflow-hidden">
                <div className="grid md:grid-cols-3 gap-12">
                    {[
                        { icon: Eye, title: "Skin Mapping", desc: "Hyper-spectral imaging to detect sub-dermal imperfections." },
                        { icon: Waves, title: "Sonic Therapy", desc: "Non-invasive lifting using therapeutic sound frequencies." },
                        { icon: Flower2, title: "Botanical Infusion", desc: "Purest medical-grade extracts for radical rejuvenation." }
                    ].map((item, i) => (
                        <div key={item.title} className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full border border-secondary/20 flex items-center justify-center mb-6">
                                <item.icon size={28} className="text-secondary" />
                            </div>
                            <h3 className="text-white font-heading font-black text-xl mb-3 uppercase tracking-tighter">{item.title}</h3>
                            <p className="text-sm text-gray-500 font-light leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
}
