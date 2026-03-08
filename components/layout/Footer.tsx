"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    Phone,
    Mail,
    MapPin,
    Instagram,
    Facebook,
    Youtube,
    Linkedin,
    ArrowRight,
    Heart,
    Sparkles,
} from "lucide-react";
import { CLINIC } from "@/lib/constants";
import { dentalServices, dermatologyServices } from "@/data/services";
import { newsletterSchema, type NewsletterFormData } from "@/lib/validations";
import { toast } from "sonner";

export default function Footer() {
    const [submitted, setSubmitted] = useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<NewsletterFormData>({
        resolver: zodResolver(newsletterSchema),
    });

    const onSubmit = async (data: NewsletterFormData) => {
        try {
            const res = await fetch("/api/newsletter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (res.ok) {
                toast.success("Subscribed successfully! 🎉");
                setSubmitted(true);
                reset();
            } else {
                toast.error("Something went wrong. Please try again.");
            }
        } catch {
            toast.error("Network error. Please try again.");
        }
    };

    const footerLinks = [
        {
            title: "Navigation",
            links: [
                { label: "Elite Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Doctors", href: "/doctors" },
                { label: "Gallery", href: "/gallery" },
                { label: "Testimonials", href: "/testimonials" },
                { label: "Corporate Blog", href: "/blog" },
                { label: "Direct Contact", href: "/contact" },
            ]
        },
        {
            title: "Treatments",
            links: [
                ...dentalServices.slice(0, 3).map(s => ({ label: s.title, href: `/services/dental/${s.slug}` })),
                ...dermatologyServices.slice(0, 3).map(s => ({ label: s.title, href: `/services/dermatology/${s.slug}` }))
            ]
        }
    ];

    const socialLinks = [
        { icon: Instagram, href: CLINIC.social.instagram, label: "Instagram" },
        { icon: Facebook, href: CLINIC.social.facebook, label: "Facebook" },
        { icon: Youtube, href: CLINIC.social.youtube, label: "YouTube" },
        { icon: Linkedin, href: CLINIC.social.linkedin, label: "LinkedIn" },
    ];

    return (
        <footer className="bg-white text-foreground overflow-hidden pt-32 pb-12 border-t border-primary/10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Upper Footer: Logo & Brand */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-24 transition-all">
                    <div className="lg:col-span-5">
                        <Link href="/" className="flex items-center gap-4 mb-8">
                            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center p-0.5 shadow-2xl">
                                <div className="h-full w-full rounded-full bg-white flex items-center justify-center">
                                    <span className="accent-text font-heading font-black text-2xl">D</span>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-heading font-black text-3xl leading-none text-primary">
                                    Dent<span className="accent-text">Glow</span>
                                </span>
                                <span className="text-[10px] text-gray-500 uppercase tracking-[0.4em] mt-2">
                                    Pinnacle of Medical Artistry
                                </span>
                            </div>
                        </Link>
                        <p className="text-gray-400 text-lg font-light leading-relaxed max-w-md mb-12">
                            Where world-class dental expertise meets high-end dermatological couture.
                            Experience treatments curated for the world's most discerning individuals.
                        </p>

                        {/* Elite Membership Newsletter */}
                        <div className="bg-primary/5 p-8 rounded-[3rem] border border-primary/10 relative overflow-hidden shadow-sm">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
                            <h3 className="font-heading font-black text-lg mb-4 flex items-center gap-2 text-primary">
                                <Sparkles size={18} className="text-secondary" />
                                Join The Elite Circle
                            </h3>
                            <p className="text-sm text-gray-500 mb-6">Receive exclusive health insights and seasonal invitations.</p>

                            {submitted ? (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-success font-bold text-sm">
                                    Reservation complete. Welcome to the circle.
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                    <div className="relative">
                                        <input
                                            {...register("email")}
                                            type="email"
                                            placeholder="Your email address"
                                            className="w-full px-6 py-4 rounded-2xl bg-white text-primary placeholder:text-gray-400 text-sm border border-primary/20 focus:border-primary focus:outline-none transition-all shadow-sm"
                                        />
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="absolute right-2 top-2 bottom-2 px-5 rounded-xl bg-primary text-white hover:bg-accent transition-all disabled:opacity-50 flex items-center justify-center shadow-lg shadow-primary/20"
                                        >
                                            <ArrowRight size={20} />
                                        </button>
                                    </div>
                                    {errors.email && (
                                        <p className="text-[10px] text-destructive uppercase font-bold tracking-widest">{errors.email.message}</p>
                                    )}
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Middle Column Links */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
                        {footerLinks.map((group) => (
                            <div key={group.title}>
                                <h3 className="accent-text font-heading font-black text-xs uppercase tracking-[0.3em] mb-8">
                                    {group.title}
                                </h3>
                                <ul className="space-y-4">
                                    {group.links.map((link) => (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-2 group"
                                            >
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary/50 scale-0 group-hover:scale-100 transition-transform" />
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        {/* Contact Info */}
                        <div>
                            <h3 className="accent-text font-heading font-black text-xs uppercase tracking-[0.3em] mb-8">
                                Concierge
                            </h3>
                            <ul className="space-y-6">
                                <li className="flex gap-4">
                                    <MapPin size={24} className="text-secondary-foreground shrink-0" />
                                    <p className="text-sm text-gray-500 leading-relaxed italic">{CLINIC.addressShort}</p>
                                </li>
                                <li>
                                    <a href={`tel:${CLINIC.phone}`} className="flex items-center gap-4 text-sm text-gray-500 hover:text-primary transition-colors group">
                                        <Phone size={24} className="text-secondary-foreground group-hover:scale-110 transition-transform" />
                                        {CLINIC.phoneDisplay}
                                    </a>
                                </li>
                                <li>
                                    <a href={`mailto:${CLINIC.email}`} className="flex items-center gap-4 text-sm text-gray-500 hover:text-primary transition-colors group">
                                        <Mail size={24} className="text-secondary-foreground group-hover:scale-110 transition-transform" />
                                        {CLINIC.email}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-8">
                        {socialLinks.map(({ icon: Icon, href, label }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-primary transition-colors transition-transform hover:scale-125"
                                aria-label={label}
                            >
                                <Icon size={24} />
                            </a>
                        ))}
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-2">
                        <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-gray-400">
                            <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Privacy</Link>
                            <Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link>
                        </div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest flex items-center gap-2">
                            © 2025 DentGlow Elite. Crafted with <Heart size={14} className="text-primary fill-primary" /> for Visual Excellence.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
