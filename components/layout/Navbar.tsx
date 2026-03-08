"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    Phone,
    Menu,
    X,
    ChevronDown,
    Calendar,
    Search,
    User,
} from "lucide-react";
import { NAV_LINKS, CLINIC } from "@/lib/constants";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
        setServicesOpen(false);
    }, [pathname]);

    const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "py-3 px-4 md:px-8"
                    : "py-6 px-4 md:px-8"
                    }`}
            >
                <div
                    className={`mx-auto max-w-7xl transition-all duration-500 rounded-[2rem] px-6 md:px-10 ${scrolled
                        ? "glass bg-white/90 shadow-[0_8px_32px_rgba(0,119,182,0.1)] border-primary/20"
                        : "bg-transparent border-transparent"
                        }`}
                >
                    <div className="flex h-16 md:h-20 items-center justify-between">
                        {/* Elegant Logo */}
                        <Link href="/" className="flex items-center gap-3">
                            <div className="relative h-10 w-10 overflow-hidden rounded-full bg-gradient-to-tr from-primary to-secondary p-[1px]">
                                <div className="h-full w-full rounded-full bg-white flex items-center justify-center">
                                    <span className="accent-text font-heading font-black text-xl">D</span>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-heading font-extrabold text-xl tracking-tight leading-none text-primary">
                                    Dent<span className="text-secondary-foreground">Glow</span>
                                </span>
                                <span className="text-[9px] uppercase tracking-[0.3em] mt-1 text-gray-500">
                                    Elite Medical Care
                                </span>
                            </div>
                        </Link>

                        {/* Premium Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-4 xl:gap-8 ml-4 xl:ml-8 flex-nowrap whitespace-nowrap">
                            {NAV_LINKS.map((link) => (
                                <div
                                    key={link.label}
                                    className="relative"
                                    onMouseEnter={() => link.children && setServicesOpen(true)}
                                    onMouseLeave={() => link.children && setServicesOpen(false)}
                                >
                                    <Link
                                        href={link.href}
                                        className={`group relative py-2 px-1 text-sm font-semibold uppercase tracking-widest transition-all duration-300 ${scrolled ? "text-primary/70 hover:text-primary" : "text-primary/70 hover:text-primary"
                                            } ${isActive(link.href) ? "text-primary!" : ""}`}
                                    >
                                        {link.label}
                                        {link.children && <ChevronDown size={12} className="inline ml-1 opacity-50 group-hover:rotate-180 transition-transform" />}
                                        <span className={`absolute bottom-0 left-0 h-[2px] bg-primary transition-all duration-300 ${isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"}`} />
                                    </Link>

                                    {/* Elevated Mega Menu */}
                                    <AnimatePresence>
                                        {link.children && servicesOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                                                className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[650px] overflow-hidden rounded-[2.5rem] bg-white p-8 shadow-[0_20px_50px_rgba(0,119,182,0.1)] border border-primary/10 grid grid-cols-2 gap-8"
                                            >
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />
                                                {link.children.map((group) => (
                                                    <div key={group.group} className="relative z-10">
                                                        <h4 className="accent-text font-heading font-black text-xs uppercase tracking-[0.2em] mb-4">
                                                            {group.group}
                                                        </h4>
                                                        <ul className="space-y-3">
                                                            {group.items.map((item) => (
                                                                <li key={item.href}>
                                                                    <Link
                                                                        href={item.href}
                                                                        className="text-sm text-gray-500 hover:text-primary flex items-center gap-2 group/item transition-colors"
                                                                    >
                                                                        <span className="w-1.5 h-1.5 rounded-full bg-primary scale-0 group-hover/item:scale-100 transition-transform" />
                                                                        {item.label}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </nav>

                        {/* Action Bar */}
                        <div className="hidden lg:flex items-center gap-6">
                            <button className={`p-2 rounded-full hover:bg-white/5 transition-colors ${scrolled ? "text-white" : "text-primary"}`}>
                                <Search size={20} />
                            </button>
                            <Link
                                href="/book-appointment"
                                className="group relative px-8 py-3.5 rounded-full overflow-hidden bg-primary transition-all hover:shadow-[0_0_30px_rgba(0,119,182,0.3)] shadow-xl shadow-primary/20"
                            >
                                <div className="absolute inset-0 bg-secondary group-hover:bg-cyan-400 transition-colors duration-300" />
                                <span className="relative z-10 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary group-hover:text-primary transition-colors">
                                    <Calendar size={16} />
                                    Book Elite Care
                                </span>
                            </Link>
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            className={`lg:hidden p-3 rounded-full transition-colors ${scrolled ? "bg-primary/10 text-primary" : "bg-primary/5 text-primary"}`}
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Cinematic Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-[100] bg-white flex flex-col p-6 overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -mr-48 -mt-48" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] -ml-40 -mb-40" />

                        <div className="flex items-center justify-between mb-12">
                            <span className="accent-text font-heading font-black text-2xl">DentGlow Elite</span>
                            <button onClick={() => setMobileOpen(false)} className="p-3 bg-primary/10 rounded-full text-primary">
                                <X size={28} />
                            </button>
                        </div>

                        <nav className="flex-1 space-y-6">
                            {NAV_LINKS.map((link, i) => (
                                <motion.div
                                    key={link.label}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        className="text-4xl font-heading font-light text-primary hover:text-secondary-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>

                        <div className="mt-auto space-y-4">
                            <a href={`tel:${CLINIC.phone}`} className="flex items-center gap-4 text-gray-400 text-lg">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Phone size={20} className="text-primary" />
                                </div>
                                {CLINIC.phoneDisplay}
                            </a>
                            <Link
                                href="/book-appointment"
                                className="flex items-center justify-center gap-3 w-full py-5 rounded-[2rem] bg-secondary text-primary font-black uppercase tracking-widest shadow-xl"
                            >
                                <Calendar size={20} />
                                Book Experience
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
