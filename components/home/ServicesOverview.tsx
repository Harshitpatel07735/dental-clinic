"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { dentalServices, dermatologyServices } from "@/data/services";
import {
    SectionHeading,
    SectionWrapper,
} from "@/components/shared/SectionComponents";

type TabKey = "dental" | "dermatology";

export default function ServicesOverview() {
    const [activeTab, setActiveTab] = useState<TabKey>("dental");

    const tabs: { key: TabKey; label: string; icon: any }[] = [
        { key: "dental", label: "Dental Excellence", icon: LucideIcons.Stethoscope },
        { key: "dermatology", label: "Skin Couture", icon: LucideIcons.Sparkles },
    ];

    const services = activeTab === "dental" ? dentalServices : dermatologyServices;

    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <SectionWrapper className="bg-white border-y border-primary/5" id="services">
            <SectionHeading
                badge="Elite Treatments"
                title="Clinical Facilities"
                subtitle="Explore our selection of premium services designed for discerning patients who value precision and artistry."
            />

            {/* Premium Gold Tabs */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
                <div className="inline-flex glass p-2 rounded-[2.5rem] border border-primary/5 shadow-xl shadow-primary/5">
                    {tabs.map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key)}
                            className={`relative flex items-center gap-3 px-8 py-4 rounded-[2rem] text-sm font-black uppercase tracking-widest transition-all duration-500 overflow-hidden ${activeTab === tab.key ? "text-white" : "text-primary/50 hover:text-primary"
                                }`}
                        >
                            {activeTab === tab.key && (
                                <motion.div
                                    layoutId="tab-bg"
                                    className="absolute inset-0 bg-primary shadow-[0_0_20px_rgba(0,119,182,0.3)]"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <tab.icon size={18} className="relative z-10" />
                            <span className="relative z-10">{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-primary/40"
                >
                    <span>Scroll to explore</span>
                    <div className="flex items-center gap-1 group">
                        <motion.div
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <LucideIcons.ArrowRight size={14} />
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Luxury Service Horizontal Scroll */}
            <div className="relative">
                <motion.div
                    className="flex gap-8 overflow-x-auto pb-12 pt-4 px-4 scrollbar-hide snap-x snap-mandatory"
                    style={{ perspective: "1000px" }}
                >
                    <AnimatePresence mode="popLayout">
                        {services.map((service, index) => {
                            const IconComponent = LucideIcons[service.icon as keyof typeof LucideIcons] as any || LucideIcons.Stethoscope;
                            return (
                                <motion.div
                                    key={service.slug}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                    animate={{
                                        opacity: hoveredIndex === null ? 1 : hoveredIndex === index ? 1 : 0.4,
                                        scale: hoveredIndex === null ? 1 : hoveredIndex === index ? 1.05 : 0.95,
                                        filter: hoveredIndex === null ? "blur(0px)" : hoveredIndex === index ? "blur(0px)" : "blur(2px)",
                                        y: 0,
                                        zIndex: hoveredIndex === index ? 50 : 0
                                    }}
                                    exit={{ opacity: 0, scale: 0.9, y: -20 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 25,
                                        opacity: { duration: 0.3 }
                                    }}
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                    className="min-w-[320px] md:min-w-[420px] snap-center cursor-none relative"
                                >
                                    <Link href={`/services/${activeTab}/${service.slug}`}>
                                        <motion.div
                                            whileHover={{
                                                rotateY: 8,
                                                rotateX: -4,
                                                translateZ: 20
                                            }}
                                            className="group relative p-10 h-[520px] rounded-[3.5rem] bg-white border border-primary/5 shadow-sm hover:shadow-2xl transition-all duration-700 flex flex-col overflow-hidden"
                                        >
                                            {/* Decorative Background Element */}
                                            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/[0.02] rounded-full -mr-24 -mt-24 group-hover:bg-primary/[0.05] transition-colors duration-700" />

                                            <div className="relative z-10">
                                                <motion.div
                                                    whileHover={{ rotateY: 360 }}
                                                    transition={{ duration: 0.8, ease: "easeInOut" }}
                                                    className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-500"
                                                >
                                                    <IconComponent size={32} className="text-primary" />
                                                </motion.div>
                                                <h3 className="font-heading font-black text-2xl text-foreground mb-4 group-hover:text-primary transition-colors">
                                                    {service.title}
                                                </h3>
                                                <p className="text-gray-400 text-sm leading-relaxed mb-10 font-light group-hover:text-gray-500 transition-colors line-clamp-3">
                                                    {service.shortDescription}
                                                </p>

                                                <div className="flex items-center justify-between border-t border-primary/5 pt-6 mt-auto">
                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Standard Duration</span>
                                                        <span className="text-xs font-bold text-foreground/70">{service.duration}</span>
                                                    </div>
                                                    <div className="w-10 h-10 rounded-full border border-primary/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary transition-all duration-500">
                                                        <LucideIcons.ArrowUpRight size={18} className="text-gray-400 group-hover:text-white" />
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>

                {/* Gradient Fades for Scroll */}
                <div className="absolute left-0 top-0 bottom-12 w-20 bg-gradient-to-r from-white to-transparent pointer-events-none z-10 opacity-0 md:opacity-100" />
                <div className="absolute right-0 top-0 bottom-12 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none z-10 opacity-0 md:opacity-100" />
            </div>

            {/* Bottom CTA Overlay */}
            <div className="text-center mt-8">
                <Link
                    href={`/services/${activeTab}`}
                    className="inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-primary hover:text-accent transition-all group"
                >
                    View All {activeTab} Programs
                    <div className="w-12 h-px bg-primary group-hover:w-20 group-hover:bg-accent transition-all" />
                </Link>
            </div>
        </SectionWrapper>
    );
}
