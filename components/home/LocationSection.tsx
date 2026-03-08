"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, Sparkles } from "lucide-react";
import { CLINIC } from "@/lib/constants";
import { SectionHeading, SectionWrapper } from "@/components/shared/SectionComponents";

export default function LocationSection() {
    return (
        <SectionWrapper className="bg-background pt-0 pb-32">
            <div className="grid lg:grid-cols-12 gap-12 items-stretch">
                {/* Left: Interactive Info Card */}
                <div className="lg:col-span-5 flex flex-col">
                    <div className="p-10 md:p-14 rounded-[3.5rem] bg-accent text-white h-full relative overflow-hidden shadow-2xl">
                        {/* Shimmering Ambient Light */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]" />

                        <div className="relative z-10">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-3 px-5 py-1.5 rounded-full border border-secondary/20 bg-secondary/5 mb-8"
                            >
                                <Sparkles size={16} className="text-secondary" />
                                <span className="text-primary font-black text-[9px] uppercase tracking-[0.4em]">Visit the Sanctuary</span>
                            </motion.div>

                            <h2 className="font-heading font-black text-4xl md:text-5xl mb-10 leading-tight">
                                Where Precision <br />
                                Meets <span className="text-primary">Privacy.</span>
                            </h2>

                            <div className="space-y-10">
                                <div className="flex gap-6 group">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-primary transition-all duration-500">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Our Address</p>
                                        <p className="text-lg font-light leading-relaxed">{CLINIC.address}</p>
                                    </div>
                                </div>

                                <div className="flex gap-6 group">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-primary transition-all duration-500">
                                        <Clock size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Private Hours</p>
                                        <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                                            {CLINIC.hours.slice(0, 5).map(h => (
                                                <div key={h.day} className="flex justify-between text-sm">
                                                    <span className="text-gray-400">{h.day}</span>
                                                    <span className="font-bold">{h.time.split(" – ")[0]}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-16 pt-10 border-t border-white/5 flex flex-wrap gap-4">
                                <a
                                    href={`https://maps.google.com/?q=${encodeURIComponent(CLINIC.address)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 min-w-[180px] bg-secondary text-primary font-black uppercase tracking-widest text-xs py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl"
                                >
                                    <Send size={18} />
                                    Directions
                                </a>
                                <a
                                    href={`tel:${CLINIC.phone}`}
                                    className="flex-1 min-w-[180px] border border-white/20 text-white font-black uppercase tracking-widest text-xs py-5 rounded-2xl flex items-center justify-center hover:bg-white hover:text-accent transition-all"
                                >
                                    Contact Desk
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Embedded Cinematic Map */}
                <div className="lg:col-span-7 h-[500px] lg:h-auto">
                    <div className="w-full h-full rounded-[3.5rem] overflow-hidden border border-accent/5 shadow-2xl relative">
                        {/* Map Overlay for brand integration */}
                        <div className="absolute inset-0 border-[20px] border-accent pointer-events-none z-10 hidden lg:block" />
                        <iframe
                            title="Clinic Location"
                            src={CLINIC.mapEmbedUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2) opacity(0.8)" }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="grayscale contrast-125"
                        />
                        {/* Floating Marker Label */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                            <div className="px-6 py-3 rounded-full glass-dark text-white font-black uppercase tracking-[0.2em] text-[10px] animate-bounce shadow-2xl">
                                DentGlow Elite
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
