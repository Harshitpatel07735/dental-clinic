"use client";

import { useState } from "react";
import Link from "next/link";
import { HelpCircle, Calendar, Phone } from "lucide-react";
import { faqCategories } from "@/data/faqs";
import { SectionWrapper, SectionHeading, AnimatedItem } from "@/components/shared/SectionComponents";
import { CLINIC } from "@/lib/constants";

export default function FAQPage() {
    const [activeCategory, setActiveCategory] = useState(faqCategories[0].slug);

    const activeFaqs = faqCategories.find((c) => c.slug === activeCategory)?.faqs || [];

    return (
        <div className="pt-20">
            <SectionWrapper>
                <SectionHeading
                    badge="Help Center"
                    title="Frequently Asked Questions"
                    subtitle="Find answers to the most common questions about our services, procedures, and policies."
                />

                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Category sidebar */}
                    <div className="lg:col-span-1">
                        <nav className="space-y-1 sticky top-24">
                            {faqCategories.map((cat) => (
                                <button
                                    key={cat.slug}
                                    onClick={() => setActiveCategory(cat.slug)}
                                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeCategory === cat.slug
                                            ? "bg-primary text-white shadow-lg shadow-primary/25"
                                            : "text-gray-500 hover:bg-muted hover:text-accent"
                                        }`}
                                >
                                    {cat.title}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* FAQ items */}
                    <div className="lg:col-span-3">
                        <div className="space-y-4">
                            {activeFaqs.map((faq, i) => (
                                <AnimatedItem key={faq.question} delay={i * 0.05}>
                                    <details className="group p-5 rounded-2xl bg-white border border-border/50 shadow-sm">
                                        <summary className="font-heading font-bold text-accent cursor-pointer list-none flex items-center justify-between gap-4">
                                            <span className="flex items-center gap-3">
                                                <HelpCircle size={18} className="text-primary shrink-0" />
                                                {faq.question}
                                            </span>
                                            <span className="text-primary text-xl shrink-0 group-open:rotate-45 transition-transform">+</span>
                                        </summary>
                                        <p className="text-sm text-gray-500 leading-relaxed mt-3 pl-9">{faq.answer}</p>
                                    </details>
                                </AnimatedItem>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Still have questions? */}
                <div className="text-center mt-16 p-8 rounded-3xl bg-muted border border-border/50">
                    <h3 className="font-heading font-bold text-xl text-accent mb-2">Still have questions?</h3>
                    <p className="text-sm text-gray-500 mb-6">
                        Can&apos;t find what you&apos;re looking for? Reach out to our team directly.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark transition-all"
                        >
                            Contact Us
                        </Link>
                        <a
                            href={`tel:${CLINIC.phone}`}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-all"
                        >
                            <Phone size={18} />
                            {CLINIC.phoneDisplay}
                        </a>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
