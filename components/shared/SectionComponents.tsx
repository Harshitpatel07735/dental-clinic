"use client";

import { useRef, useEffect, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

/* ─────────  SECTION HEADING ELITE  ───────── */
interface SectionHeadingProps {
    badge?: string;
    title: string;
    subtitle?: string;
    center?: boolean;
    light?: boolean;
}

export function SectionHeading({
    badge,
    title,
    subtitle,
    center = true,
    light = false,
}: SectionHeadingProps) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`mb-16 md:mb-24 ${center ? "text-center" : ""}`}
        >
            {badge && (
                <div className="flex items-center justify-center gap-3 mb-6">
                    <div className={`h-[1px] w-8 ${light ? "bg-white/20" : "bg-primary/20"}`} />
                    <span className={`text-[10px] font-black uppercase tracking-[0.4em] ${light ? "text-secondary" : "text-primary"}`}>
                        {badge}
                    </span>
                    <div className={`h-[1px] w-8 ${light ? "bg-white/20" : "bg-primary/20"}`} />
                </div>
            )}
            <h2
                className={`font-heading font-black text-4xl md:text-5xl lg:text-7xl leading-[1.1] mb-8 ${light ? "text-white" : "text-[#2D3436]"
                    }`}
            >
                {title.split(" ").map((word, i) => (
                    <span key={i} className="inline-block mr-[0.2em] last:mr-0">
                        {word}
                    </span>
                ))}
            </h2>
            {subtitle && (
                <p
                    className={`max-w-2xl text-lg md:text-xl font-light leading-relaxed ${center ? "mx-auto" : ""
                        } ${light ? "text-white/60" : "text-gray-500"}`}
                >
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
}

/* ─────────  SECTION WRAPPER  ───────── */
interface SectionWrapperProps {
    children: ReactNode;
    className?: string;
    id?: string;
    noPadding?: boolean;
}

export function SectionWrapper({ children, className = "", id, noPadding = false }: SectionWrapperProps) {
    return (
        <section
            id={id}
            className={`relative overflow-hidden ${noPadding ? "" : "py-24 md:py-32 lg:py-40"} ${className}`}
        >
            <div className="container mx-auto px-4 md:px-8 relative z-10">{children}</div>
        </section>
    );
}

/* ─────────  ANIMATED ITEM (Elite Reveal)  ───────── */
interface AnimatedItemProps {
    children: ReactNode;
    delay?: number;
    className?: string;
    direction?: "up" | "down" | "left" | "right";
}

export function AnimatedItem({
    children,
    delay = 0,
    className = "",
    direction = "up"
}: AnimatedItemProps) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    const getInitial = () => {
        switch (direction) {
            case "up": return { opacity: 0, y: 50 };
            case "down": return { opacity: 0, y: -50 };
            case "left": return { opacity: 0, x: 50 };
            case "right": return { opacity: 0, x: -50 };
        }
    };

    return (
        <motion.div
            ref={ref}
            initial={getInitial()}
            animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/* ─────────  COUNTER ANIMATION ELITE  ───────── */
interface CounterAnimationProps {
    target: number;
    suffix?: string;
}

export function CounterAnimation({ target, suffix = "" }: CounterAnimationProps) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (!inView) return;
        let start = 0;
        const duration = 2000;
        const startTime = performance.now();

        const updateCount = (currentTime: number) => {
            const progress = (currentTime - startTime) / duration;
            if (progress < 1) {
                setCount(Math.floor(progress * target));
                requestAnimationFrame(updateCount);
            } else {
                setCount(target);
            }
        };

        requestAnimationFrame(updateCount);
    }, [inView, target]);

    return (
        <span ref={ref} className="font-heading font-black tabular-nums">
            {count.toLocaleString()}
            {suffix}
        </span>
    );
}
