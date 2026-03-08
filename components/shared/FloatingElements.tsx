"use client";

import { useState, useEffect } from "react";
import { MessageCircle, Phone, ArrowUp, X, Cookie, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CLINIC } from "@/lib/constants";

/* ─────────  ELITE FLOATING ACTIONS  ───────── */
export function WhatsAppButton() {
    return (
        <a
            href={`https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(CLINIC.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="fixed bottom-24 lg:bottom-10 right-6 z-40 group"
        >
            <div className="relative">
                {/* Gold Glow ring */}
                <div className="absolute inset-x-[-10px] inset-y-[-10px] rounded-full bg-secondary/20 blur-xl animate-pulse" />
                <div className="relative w-16 h-16 rounded-full bg-accent flex items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.3)] border border-white/10 group-hover:scale-110 transition-all duration-500 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-green-500/20 to-transparent" />
                    <MessageCircle size={28} className="text-secondary" />
                </div>
            </div>
        </a>
    );
}

export function CallButton() {
    return (
        <a
            href={`tel:${CLINIC.phone}`}
            aria-label="Call clinic"
            className="fixed bottom-24 lg:bottom-32 right-6 z-40 hidden lg:flex group"
        >
            <div className="w-14 h-14 rounded-full bg-accent border border-white/10 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-secondary group-hover:text-primary transition-all duration-500">
                <Phone size={22} className="text-secondary group-hover:text-primary transition-colors" />
            </div>
        </a>
    );
}

export function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 1000);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    aria-label="Back to top"
                    className="fixed bottom-52 right-8 z-30 flex flex-col items-center gap-2 group"
                >
                    <div className="w-10 h-10 rounded-full glass-dark border border-white/10 flex items-center justify-center text-white/50 group-hover:text-secondary transition-all">
                        <ArrowUp size={18} />
                    </div>
                </motion.button>
            )}
        </AnimatePresence>
    );
}

/* ─────────  LUXURY COOKIE CONSENT  ───────── */
export function CookieConsent() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem("elite-cookie-consent");
        if (!consent) {
            const timer = setTimeout(() => setShow(true), 3000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAction = (status: string) => {
        localStorage.setItem("elite-cookie-consent", status);
        setShow(false);
    };

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:max-w-md z-[100]"
                >
                    <div className="glass-dark p-8 rounded-[2.5rem] border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />

                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 rounded-2xl bg-secondary/10 border border-secondary/20">
                                    <Cookie size={24} className="text-secondary" />
                                </div>
                                <div>
                                    <h4 className="font-heading font-black text-sm text-white uppercase tracking-widest leading-none">
                                        Private Experience
                                    </h4>
                                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-2 block">Cookie Policy</span>
                                </div>
                            </div>

                            <p className="text-[11px] text-gray-400 leading-relaxed mb-6 font-light">
                                To ensure your journey through the DentGlow digital sanctuary is seamless,
                                we use premium cookies for analytics and personalization.
                            </p>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => handleAction("accepted")}
                                    className="flex-1 px-6 py-3 rounded-xl bg-secondary text-primary text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all"
                                >
                                    Accept All
                                </button>
                                <button
                                    onClick={() => handleAction("declined")}
                                    className="px-6 py-3 rounded-xl border border-white/10 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all"
                                >
                                    Decline
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
