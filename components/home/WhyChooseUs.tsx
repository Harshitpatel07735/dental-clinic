"use client";

import { motion } from "framer-motion";
import {
    Award,
    Star,
    Microscope,
    ShieldCheck,
    Users,
    Clock,
    Zap,
    Sparkles
} from "lucide-react";
import {
    SectionHeading,
    SectionWrapper,
    CounterAnimation,
    AnimatedItem
} from "@/components/shared/SectionComponents";

const features = [
    {
        icon: Award,
        title: "International Standards",
        desc: "ISO Certified clinical environments with world-class sterilization protocols."
    },
    {
        icon: Star,
        title: "Elite Specialists",
        desc: "Our board-certified consultants hold pedigrees from world-renowned medical institutions."
    },
    {
        icon: Microscope,
        title: "Pioneer Technology",
        desc: "Equipped with AI-driven diagnostics and state-of-the-art medical lasers."
    },
    {
        icon: ShieldCheck,
        title: "Guaranteed Artistry",
        desc: "Every procedure is a masterpiece, backed by our obsession with precision."
    },
    {
        icon: HeartPulse,
        title: "Bespoke Wellness",
        desc: "Tailored treatment journeys crafted for your unique biological blueprint."
    },
    {
        icon: Zap,
        title: "Pain-Free Luxury",
        desc: "Advanced sedation and minimally invasive techniques for total comfort."
    }
];

import { HeartPulse } from "lucide-react";

export default function WhyChooseUs() {
    return (
        <SectionWrapper className="bg-background">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
                <div className="relative">
                    <SectionHeading
                        center={false}
                        badge="The DentGlow Way"
                        title="Obsessed with Perfection."
                        subtitle="We don't just treat; we curate. Our clinic is an sanctuary where medical science meets aesthetic artistry."
                    />

                    {/* Stats Grid - Luxury Cards */}
                    <div className="grid grid-cols-2 gap-6 mt-12">
                        {[
                            { label: "Elite Patients", val: 5000, suffix: "+" },
                            { label: "Master Surgeons", val: 15, suffix: "" },
                            { label: "Successful Journeys", val: 12, suffix: "k+" },
                            { label: "Global Awards", val: 25, suffix: "" },
                        ].map((stat, i) => (
                            <AnimatedItem key={stat.label} delay={i * 0.1}>
                                <div className="p-8 rounded-[2rem] bg-accent group hover:bg-primary transition-all duration-500 shadow-2xl">
                                    <div className="flex flex-col">
                                        <span className="text-4xl font-heading font-black text-white mb-2">
                                            <CounterAnimation target={stat.val} suffix={stat.suffix} />
                                        </span>
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70">
                                            {stat.label}
                                        </span>
                                    </div>
                                </div>
                            </AnimatedItem>
                        ))}
                    </div>
                </div>

                {/* Feature Grid */}
                <div className="grid sm:grid-cols-2 gap-8">
                    {features.map((f, i) => (
                        <AnimatedItem key={f.title} delay={i * 0.1} direction={i % 2 === 0 ? "right" : "left"}>
                            <div className="group p-8 rounded-[2.5rem] border border-accent/5 hover:border-secondary/20 hover:bg-white transition-all shadow-sm hover:shadow-2xl">
                                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 border border-secondary/10 group-hover:bg-secondary transition-all">
                                    <f.icon size={24} className="text-secondary group-hover:text-primary transition-colors" />
                                </div>
                                <h4 className="font-heading font-black text-lg text-accent mb-3 uppercase tracking-tight">
                                    {f.title}
                                </h4>
                                <p className="text-sm text-gray-400 font-light leading-relaxed">
                                    {f.desc}
                                </p>
                            </div>
                        </AnimatedItem>
                    ))}
                </div>
            </div>

            {/* Cinematic Large Badge */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-[-1]"
            >
                <span className="text-[18vw] font-heading font-black text-accent/[0.02] uppercase select-none">
                    Pinnacle
                </span>
            </motion.div>
        </SectionWrapper>
    );
}
