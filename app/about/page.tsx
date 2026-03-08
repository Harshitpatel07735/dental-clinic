"use client";

import { motion } from "framer-motion";
import { CLINIC } from "@/lib/constants";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";
import { Sparkles, Award, ShieldCheck, HeartPulse, History, Target } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="pt-32">
            {/* Elegant Hero Header */}
            <SectionWrapper className="bg-background pb-0" noPadding>
                <div className="text-center mb-16 md:mb-24 px-4 overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-secondary/20 bg-secondary/5 mb-10"
                    >
                        <Sparkles size={18} className="text-secondary" />
                        <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">Our Legacy</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-8xl lg:text-9xl font-heading font-black text-accent leading-[0.9] mb-12">
                        Pioneering <br />
                        <span className="italic font-serif text-primary">Aesthetics.</span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-gray-400 text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed mb-20"
                    >
                        Founded on the principles of luxury, precision, and privacy, DentGlow has
                        redefined the landscape of combined dental and dermatology care for over 15 years.
                    </motion.p>

                    <div className="relative aspect-[21/9] rounded-[4rem] overflow-hidden shadow-2xl border border-accent/5">
                        <div className="absolute inset-0 bg-accent/20 mix-blend-multiply" />
                        <img
                            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1600&q=80"
                            alt="Elite Clinic Environment"
                            className="w-full h-full object-cover grayscale-[30%]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    </div>
                </div>
            </SectionWrapper>

            {/* Mission & Vision Section */}
            <SectionWrapper className="bg-background overflow-visible">
                <div className="grid lg:grid-cols-2 gap-24 items-center">
                    <AnimatedItem direction="right">
                        <div className="space-y-12">
                            <SectionHeading
                                center={false}
                                badge="Philosophy"
                                title="The Art of Precision."
                                subtitle="At our sanctuary, we believe that true beauty is born from the intersection of health and artistry."
                            />

                            <div className="space-y-8">
                                <div className="flex gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                                        <History size={26} className="text-secondary" />
                                    </div>
                                    <div>
                                        <h3 className="font-heading font-black text-xl mb-2 uppercase tracking-tight">Our Evolution</h3>
                                        <p className="text-sm text-gray-400 font-light leading-relaxed">
                                            What started as a boutique dental studio in 2010 has evolved into India's most prestigious
                                            multidisciplinary clinic for holistic aesthetic transformations.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                                        <Target size={26} className="text-secondary" />
                                    </div>
                                    <div>
                                        <h3 className="font-heading font-black text-xl mb-2 uppercase tracking-tight">Our Mandate</h3>
                                        <p className="text-sm text-gray-400 font-light leading-relaxed">
                                            To provide a seamless, concierge-led experience where every procedure is
                                            executed with surgical precision and artistic flair.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedItem>

                    <AnimatedItem direction="left">
                        <div className="relative p-12 rounded-[4rem] bg-accent text-white shadow-2xl overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]" />
                            <QuoteIcon className="absolute -top-10 -right-10 w-48 h-48 text-white/5 opacity-30" />

                            <p className="text-2xl md:text-3xl font-serif italic font-light leading-relaxed mb-12 relative z-10">
                                &ldquo;We don't chase trends; we set the standards for clinical excellence.
                                Your face is our canvas, and your health is our masterpiece.&rdquo;
                            </p>

                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-16 h-16 rounded-full border-2 border-secondary/30 p-1">
                                    <img
                                        src="https://images.unsplash.com/photo-1559839734-2b71f1536783?w=200&q=80"
                                        alt="Clinical Director"
                                        className="w-full h-full object-cover rounded-full"
                                    />
                                </div>
                                <div>
                                    <p className="font-heading font-black text-lg text-primary leading-tight">Dr. Sarah D'Souza</p>
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Clinical Director & Founder</p>
                                </div>
                            </div>
                        </div>
                    </AnimatedItem>
                </div>
            </SectionWrapper>

            {/* Core Values - Luxury Cards */}
            <SectionWrapper className="bg-accent overflow-hidden">
                <SectionHeading
                    light
                    badge="The Foundation"
                    title="Immutable Values"
                    subtitle="Four pillars that support our commitment to delivering the extraordinary."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: ShieldCheck, title: "Discrete Privacy", desc: "Your journey remains strictly confidential within our gated environment." },
                        { icon: Award, title: "Artisanal Care", desc: "Every treatment is custom-sculpted for your unique physiognomy." },
                        { icon: HeartPulse, title: "Biological Safety", desc: "We use only the most biocompatible, high-grade materials in existence." },
                        { icon: Target, title: "Precision Focus", desc: "State-of-the-art optical and robotic systems guide every clinical action." },
                    ].map((val, i) => (
                        <div key={val.title} className="p-10 rounded-[3rem] bg-white/5 border border-white/5 hover:border-secondary/30 hover:bg-white/10 transition-all duration-500">
                            <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-8 border border-secondary/20">
                                <val.icon size={28} className="text-secondary" />
                            </div>
                            <h3 className="font-heading font-black text-xl text-white mb-4 uppercase tracking-tighter">{val.title}</h3>
                            <p className="text-sm text-gray-500 font-light leading-relaxed">{val.desc}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
}

function QuoteIcon(props: any) {
    return (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 8.89543 14.017 10V13H12.017V10C12.017 7.79086 13.8079 6 16.017 6H19.017C20.6739 6 22.017 7.34315 22.017 9V15C22.017 17.7505 20.1706 20.0694 17.6163 20.7621L14.017 21ZM2.01692 21L2.01692 18C2.01692 16.8954 2.91235 16 4.01692 16H7.01692C7.56921 16 8.01692 15.5523 8.01692 15V9C8.01692 8.44772 7.56921 8 7.01692 8H4.01692C2.91235 8 2.01692 8.89543 2.01692 10V13H0.0169238V10C0.0169238 7.79086 1.80778 6 4.01692 6H7.01692C8.67378 6 10.0169 7.34315 10.0169 9V15C10.0169 17.7505 8.17056 20.0694 5.61623 20.7621L2.01692 21Z" />
        </svg>
    );
}
