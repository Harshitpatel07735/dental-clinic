"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Activity } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();

    // Parallax and fade effects
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);
    const scale = useTransform(scrollY, [0, 300], [1, 0.95]);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden bg-[#F8F9FA]"
        >
            {/* 💎 HIGH-END BACKGROUND ARCHITECTURE */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Dynamic Gradient Orbs */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 100, 0],
                        y: [0, -50, 0]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-[160px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, -120, 0],
                        y: [0, 80, 0]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-secondary/20 rounded-full blur-[140px]"
                />

                {/* Advanced Medical Grid Overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(#0077B6_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.05]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:100px_100px]" />
            </div>

            <div className="container mx-auto px-4 md:px-8 relative z-20">
                <div className="grid lg:grid-cols-12 gap-16 items-center">

                    {/* 📝 CONTENT ARCHITECTURE */}
                    <motion.div
                        style={{ y: y1, opacity, scale }}
                        className="lg:col-span-12 text-center"
                    >

                        <div className="relative mb-10">
                            <motion.h1
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-5xl md:text-7xl font-heading font-black text-[#2D3436] leading-[1.1] tracking-tighter"
                            >
                                Sculpting Medical <span className="accent-text italic font-serif">Excellence.</span>
                            </motion.h1>
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-xl md:text-2xl text-gray-500 max-w-4xl font-light leading-relaxed mb-12 mx-auto"
                        >
                            Where elite medical science meets the nuance of bespoke artistry.
                            Curating transformative experiences for the world's most discerning individuals.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-6"
                        >
                            <Link
                                href="/book-appointment"
                                className="group relative w-full sm:w-auto px-12 py-6 rounded-full bg-primary text-white font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(0,119,182,0.3)] overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                <span>Reserve Your Consultation</span>
                                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                            </Link>

                            <Link
                                href="/services"
                                className="group w-full sm:w-auto px-12 py-6 rounded-full border-2 border-primary/20 text-primary font-black uppercase tracking-widest text-xs hover:bg-white hover:border-primary transition-all flex items-center justify-center gap-3"
                            >
                                <Activity size={18} className="group-hover:rotate-12 transition-transform" />
                                Discover The Portfolio
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

        </section>
    );
}
