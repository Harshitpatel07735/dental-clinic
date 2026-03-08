"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, Phone, MessageCircle, ArrowRight, Sparkles } from "lucide-react";
import { CLINIC } from "@/lib/constants";
import { SectionWrapper } from "@/components/shared/SectionComponents";

export default function AppointmentCTA() {
    return (
        <SectionWrapper className="bg-background pt-0">
            <div className="relative overflow-hidden rounded-[4rem] bg-accent p-12 md:p-24 shadow-2xl">
                {/* Dynamic Background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,78,59,0.3),transparent_70%)]" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]" />

                <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-secondary/20 bg-secondary/5 mb-10"
                        >
                            <Sparkles size={18} className="text-secondary" />
                            <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">Personalized Concierge</span>
                        </motion.div>

                        <h2 className="font-heading font-black text-5xl md:text-7xl text-white mb-8 leading-[1.1]">
                            Ready to Claim <br />
                            Your <span className="text-primary italic font-serif">Pinnacle</span>?
                        </h2>

                        <p className="text-gray-400 text-xl font-light leading-relaxed mb-12 max-w-xl">
                            Step into a world where your wellness is curated by masters.
                            Book your elite consultation today and transform your smile and skin.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6">
                            <Link
                                href="/book-appointment"
                                className="group relative px-12 py-6 rounded-full bg-secondary text-primary font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 overflow-hidden shadow-2xl"
                            >
                                <div className="absolute inset-x-0 bottom-0 h-0 bg-white group-hover:h-full transition-all duration-300" />
                                <Calendar size={20} className="relative z-10 group-hover:text-primary" />
                                <span className="relative z-10 group-hover:text-primary">Reserve My Experience</span>
                            </Link>

                            <a
                                href={`tel:${CLINIC.phone}`}
                                className="px-10 py-6 rounded-full border-2 border-white/20 text-white font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-white hover:text-accent transition-all"
                            >
                                <Phone size={18} />
                                Speak with Concierge
                            </a>
                        </div>
                    </div>

                    {/* Secondary Contact Channels */}
                    <div className="hidden lg:flex flex-col gap-8">
                        {[
                            {
                                icon: MessageCircle,
                                title: "WhatsApp Concierge",
                                desc: "Instant support for your elite booking.",
                                color: "bg-green-500/10 text-green-500",
                                href: `https://wa.me/${CLINIC.whatsappNumber}`
                            },
                            {
                                icon: Phone,
                                title: "Priority Call Strip",
                                desc: "Dedicated line for VIP members.",
                                color: "bg-secondary/10 text-secondary",
                                href: `tel:${CLINIC.phone}`
                            }
                        ].map((item, i) => (
                            <motion.a
                                key={item.title}
                                href={item.href}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.2 }}
                                className="group p-8 rounded-[3rem] bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all duration-500 flex items-center gap-6"
                            >
                                <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center shrink-0`}>
                                    <item.icon size={28} />
                                </div>
                                <div>
                                    <h4 className="text-white font-heading font-black text-xl mb-1 tracking-tight">{item.title}</h4>
                                    <p className="text-gray-500 text-sm font-light">{item.desc}</p>
                                </div>
                                <ArrowRight size={20} className="ml-auto text-gray-500 group-hover:text-white group-hover:translate-x-2 transition-all" />
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
