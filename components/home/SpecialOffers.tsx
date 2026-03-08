"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Trophy, ArrowRight, Star } from "lucide-react";
import { SectionWrapper } from "@/components/shared/SectionComponents";

export default function SpecialOffers() {
    const [mounted, setMounted] = useState(false);
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        setMounted(true);
        const getEndOfMonth = () => {
            const now = new Date();
            return new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
        };

        const updateTimer = () => {
            const diff = getEndOfMonth().getTime() - Date.now();
            if (diff <= 0) return;
            setTimeLeft({
                days: Math.floor(diff / 86400000),
                hours: Math.floor((diff % 86400000) / 3600000),
                minutes: Math.floor((diff % 3600000) / 60000),
                seconds: Math.floor((diff % 60000) / 1000),
            });
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <SectionWrapper className="bg-background">
            <div className="relative overflow-hidden rounded-[3rem] bg-accent p-1 min-h-[500px] flex items-center">
                {/* Intense Gold Glow Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-accent" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] -mr-32 -mt-32" />

                {/* Content Overlay */}
                <div className="relative w-full grid lg:grid-cols-12 gap-12 p-10 md:p-16">
                    <div className="lg:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-secondary/30 bg-secondary/10 mb-8"
                        >
                            <Trophy size={18} className="text-secondary" />
                            <span className="text-primary font-black text-xs uppercase tracking-[0.4em]">Exclusive Invitation</span>
                        </motion.div>

                        <h2 className="font-heading font-black text-4xl md:text-6xl text-white mb-6 leading-tight">
                            Elevate Your Smile <br />
                            With <span className="text-primary">Complimentary</span> <br />
                            Elite Diagnostics.
                        </h2>

                        <p className="text-gray-400 text-lg md:text-xl font-light max-w-xl mb-10 leading-relaxed">
                            For a limited time, experience the DentGlow difference with a
                            complete 3D Digital Scan and consultation — at zero cost for new members.
                        </p>

                        <Link
                            href="/book-appointment"
                            className="group relative inline-flex items-center gap-4 px-12 py-6 rounded-full bg-secondary text-primary font-black uppercase tracking-[0.2em] text-xs hover:shadow-[0_0_50px_rgba(212,175,55,0.4)] transition-all overflow-hidden"
                        >
                            <div className="absolute inset-x-0 top-0 h-0 bg-white group-hover:h-full transition-all duration-300" />
                            <span className="relative z-10 flex items-center gap-2 group-hover:text-primary transition-colors">
                                Claim My Membership
                                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                            </span>
                        </Link>
                    </div>

                    {/* Elite Countdown Ring */}
                    <div className="lg:col-span-5 flex items-center justify-center">
                        <div className="relative p-12 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-3xl shadow-2xl">
                            {/* Rotating Gold Border */}
                            <div className="absolute inset-0 rounded-full border-t-2 border-secondary animate-[spin_8s_linear_infinite]" />

                            <div className="text-center">
                                <p className="text-secondary font-black text-[10px] uppercase tracking-[0.5em] mb-6">Reservation Valid For</p>
                                <div className="flex gap-4 md:gap-6">
                                    {[
                                        { val: timeLeft.days, label: "Days" },
                                        { val: timeLeft.hours, label: "Hours" },
                                        { val: timeLeft.minutes, label: "Min" },
                                        { val: timeLeft.seconds, label: "Sec" },
                                    ].map((unit) => (
                                        <div key={unit.label} className="min-w-[60px]">
                                            <p className="text-4xl md:text-5xl font-heading font-black text-white tabular-nums mb-1">
                                                {mounted ? String(unit.val).padStart(2, "0") : "00"}
                                            </p>
                                            <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">{unit.label}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8 flex items-center justify-center gap-1.5">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} className="fill-secondary text-secondary" />
                                    ))}
                                </div>
                                <p className="text-[10px] text-gray-400 mt-2 font-bold tracking-widest uppercase">Verified Luxury Service</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
