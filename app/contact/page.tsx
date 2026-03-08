"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Mail, MapPin, Send, MessageCircle, Sparkles, Clock, Calendar } from "lucide-react";
import { CLINIC } from "@/lib/constants";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

const contactSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Valid email is required"),
    interest: z.string(),
    message: z.string(),
});
type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        defaultValues: { interest: "Aesthetic Dental Consultation" }
    });

    const onSubmit = async (data: ContactFormData) => {
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (res.ok) {
                toast.success("Request sent! We will contact you shortly.");
                setSubmitted(true);
                reset();
            } else {
                toast.error("Failed to send request. Please try again.");
            }
        } catch {
            toast.error("Network error. Please try again.");
        }
    };

    return (
        <div className="pt-32">
            {/* Elegant Header */}
            <SectionWrapper className="bg-background pb-0" noPadding>
                <div className="text-center mb-20 px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-secondary/20 bg-secondary/5 mb-10"
                    >
                        <Sparkles size={18} className="text-secondary" />
                        <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">Priority Concierge</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-8xl lg:text-9xl font-heading font-black text-accent leading-[0.9] mb-12">
                        Get In <br />
                        <span className="italic font-serif text-primary">Touch.</span>
                    </h1>
                </div>
            </SectionWrapper>

            <SectionWrapper className="bg-background overflow-visible">
                <div className="grid lg:grid-cols-2 gap-20 items-stretch">
                    {/* Elite Contact Form */}
                    <div className="p-10 md:p-14 rounded-[4rem] bg-white border border-accent/5 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-[100px]" />

                        <div className="relative z-10">
                            <h2 className="font-heading font-black text-3xl text-accent mb-4 tracking-tight">Initiate Inquiry</h2>
                            <p className="text-sm text-gray-400 font-light mb-12">Our concierge team typically responds within 3 hours.</p>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-accent/50 ml-2">Full Name</label>
                                        <input {...register("name")} type="text" placeholder="Johnathan Doe" className="w-full px-8 py-5 rounded-[2rem] bg-accent/[0.03] border border-accent/5 focus:border-secondary focus:outline-none text-sm transition-all" />
                                        {errors.name && <p className="text-destructive text-xs ml-2">{errors.name.message}</p>}
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-accent/50 ml-2">Email Address</label>
                                        <input {...register("email")} type="email" placeholder="john@elite.com" className="w-full px-8 py-5 rounded-[2rem] bg-accent/[0.03] border border-accent/5 focus:border-secondary focus:outline-none text-sm transition-all" />
                                        {errors.email && <p className="text-destructive text-xs ml-2">{errors.email.message}</p>}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-accent/50 ml-2">Select Interest</label>
                                    <select {...register("interest")} className="w-full px-8 py-5 rounded-[2rem] bg-accent/[0.03] border border-accent/5 focus:border-secondary focus:outline-none text-sm transition-all appearance-none">
                                        <option>Aesthetic Dental Consultation</option>
                                        <option>Dermatological Protocol</option>
                                        <option>Membership Inquiry</option>
                                        <option>Corporate Partnership</option>
                                    </select>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-accent/50 ml-2">Consultation Notes</label>
                                    <textarea {...register("message")} rows={4} placeholder="Briefly describe your aesthetic goals..." className="w-full px-8 py-6 rounded-[2.5rem] bg-accent/[0.03] border border-accent/5 focus:border-secondary focus:outline-none text-sm transition-all resize-none" />
                                </div>

                                {submitted ? (
                                    <div className="p-6 rounded-[2rem] bg-success/10 text-success text-center font-bold tracking-widest uppercase text-xs">
                                        Request sent successfully! Our team will contact you.
                                    </div>
                                ) : (
                                    <button disabled={isSubmitting} type="submit" className="w-full group relative py-6 rounded-full bg-accent text-white font-black uppercase tracking-widest text-xs overflow-hidden shadow-2xl transition-all disabled:opacity-50">
                                        <div className="absolute inset-x-0 bottom-0 h-0 bg-secondary group-hover:h-full transition-all duration-300" />
                                        <span className="relative z-10 group-hover:text-primary flex items-center justify-center gap-3">
                                            {isSubmitting ? "Sending..." : "Request Callback"}
                                            <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </span>
                                    </button>
                                )}
                            </form>
                        </div>
                    </div>

                    {/* Contact Channels */}
                    <div className="flex flex-col gap-10">
                        <div className="p-12 rounded-[4rem] bg-accent text-white shadow-2xl flex-1 relative overflow-hidden">
                            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-secondary/10 rounded-full blur-[100px]" />

                            <h3 className="text-primary font-heading font-black text-xs uppercase tracking-[0.4em] mb-12">Direct Channels</h3>

                            <div className="space-y-12">
                                <a href={`tel:${CLINIC.phone}`} className="flex items-center gap-8 group">
                                    <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-primary transition-all duration-500">
                                        <Phone size={28} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Voice Consultation</p>
                                        <p className="text-2xl font-heading font-black tracking-tight">{CLINIC.phoneDisplay}</p>
                                    </div>
                                </a>

                                <a href={`mailto:${CLINIC.email}`} className="flex items-center gap-8 group">
                                    <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-primary transition-all duration-500">
                                        <Mail size={28} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Digital Inquiry</p>
                                        <p className="text-2xl font-heading font-black tracking-tight">{CLINIC.email}</p>
                                    </div>
                                </a>

                                <div className="flex items-center gap-8 group">
                                    <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-primary transition-all duration-500">
                                        <Clock size={28} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Concierge Hours</p>
                                        <p className="text-lg font-light">Mon – Sat: 09:00 – 21:00</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Secondary Social/CTA Cards */}
                        <div className="grid grid-cols-2 gap-8">
                            <Link href="/book-appointment" className="p-8 rounded-[3rem] bg-secondary text-primary hover:bg-white transition-all shadow-xl flex flex-col items-center justify-center text-center gap-4 group">
                                <Calendar size={32} className="group-hover:scale-110 transition-transform" />
                                <span className="font-black uppercase tracking-widest text-[10px]">Instant Booking</span>
                            </Link>
                            <a href={`https://wa.me/${CLINIC.whatsappNumber}`} className="p-8 rounded-[3rem] bg-green-500/10 border border-green-500/20 text-green-500 hover:bg-green-500 hover:text-white transition-all shadow-xl flex flex-col items-center justify-center text-center gap-4 group">
                                <MessageCircle size={32} className="group-hover:scale-110 transition-transform" />
                                <span className="font-black uppercase tracking-widest text-[10px]">WhatsApp Care</span>
                            </a>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
