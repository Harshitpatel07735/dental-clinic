"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Search, Zap, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";

export default function BlogPreview() {
    return (
        <SectionWrapper className="bg-background">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
                <SectionHeading
                    center={false}
                    badge="The Journal"
                    title="Clinical Insights."
                    subtitle="Dive into our curated collection of articles on dental innovation and dermatological breakthroughs."
                />
                <Link
                    href="/blog"
                    className="group flex items-center gap-4 px-8 py-4 rounded-full border border-accent/10 text-accent font-black uppercase tracking-widest text-[10px] hover:bg-accent hover:text-white transition-all mb-8 md:mb-24"
                >
                    Explore All Insights
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {blogPosts.slice(0, 3).map((post, i) => (
                    <AnimatedItem key={post.slug} delay={i * 0.1}>
                        <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full bg-white rounded-[3rem] border border-accent/5 hover:border-secondary/30 transition-all duration-500 overflow-hidden hover:shadow-2xl">
                            {/* Image Showcase */}
                            <div className="relative aspect-[16/10] overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute top-6 left-6">
                                    <span className="px-4 py-1.5 rounded-full glass-dark text-[10px] font-black uppercase tracking-widest text-white shadow-xl">
                                        {post.category}
                                    </span>
                                </div>
                            </div>

                            {/* Post Content */}
                            <div className="p-8 md:p-10 flex flex-col flex-1">
                                <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">
                                    <span className="flex items-center gap-1.5">
                                        <Clock size={14} className="text-secondary" />
                                        {post.readTime}
                                    </span>
                                    <div className="w-1 h-1 rounded-full bg-gray-300" />
                                    <span>{post.date}</span>
                                </div>

                                <h3 className="font-heading font-black text-2xl text-accent mb-4 group-hover:text-primary transition-all leading-snug">
                                    {post.title}
                                </h3>

                                <p className="text-sm text-gray-400 font-light leading-relaxed mb-10 line-clamp-2">
                                    {post.excerpt}
                                </p>

                                <div className="mt-auto pt-6 border-t border-accent/5 flex items-center justify-between">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent group-hover:text-secondary transition-colors">
                                        Read Analysis
                                    </span>
                                    <div className="w-10 h-10 rounded-full border border-accent/5 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                                        <ArrowRight size={18} />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </AnimatedItem>
                ))}
            </div>
        </SectionWrapper>
    );
}
