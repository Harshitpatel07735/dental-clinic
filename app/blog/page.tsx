"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Sparkles, Filter, Newspaper } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";

export default function BlogPage() {
    return (
        <div className="pt-32">
            <SectionWrapper className="bg-background pb-0" noPadding>
                <div className="text-center mb-20 px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-secondary/20 bg-secondary/5 mb-10"
                    >
                        <Sparkles size={18} className="text-secondary" />
                        <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">Therapeutic Journal</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-8xl lg:text-9xl font-heading font-black text-accent leading-[0.9] mb-12">
                        Clinical <br />
                        <span className="italic font-serif text-primary">Knowledge.</span>
                    </h1>
                </div>

                {/* Categories Strip */}
                <div className="mx-auto max-w-7xl px-4 flex flex-wrap justify-center gap-4 mb-24">
                    {["All Insights", "Dental Innovation", "Derm Protocol", "Elite Lifestyle", "Patient Stories"].map((cat, i) => (
                        <button key={cat} className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${i === 0 ? 'bg-accent text-white' : 'bg-accent/5 text-accent hover:bg-secondary hover:text-primary border border-accent/5'}`}>
                            {cat}
                        </button>
                    ))}
                </div>
            </SectionWrapper>

            <SectionWrapper className="bg-background pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {blogPosts.map((post, i) => (
                        <AnimatedItem key={post.slug} delay={i * 0.1}>
                            <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full bg-white rounded-[3rem] border border-accent/5 hover:border-secondary/30 transition-all duration-500 overflow-hidden hover:shadow-2xl">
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

                                <div className="p-8 md:p-10 flex flex-col flex-1">
                                    <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">
                                        <span className="flex items-center gap-1.5">
                                            <Clock size={14} className="text-secondary" />
                                            {post.readTime}
                                        </span>
                                        <div className="w-1 h-1 rounded-full bg-gray-300" />
                                        <span>{post.date}</span>
                                    </div>

                                    <h3 className="font-heading font-black text-2xl text-accent mb-4 group-hover:text-primary transition-all leading-tight">
                                        {post.title}
                                    </h3>

                                    <p className="text-sm text-gray-400 font-light leading-relaxed mb-10 line-clamp-3">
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

            {/* Newsletter Feature */}
            <SectionWrapper className="bg-accent overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <h2 className="font-heading font-black text-4xl md:text-5xl text-white mb-6 leading-tight">
                            Subscribe to the <br />
                            <span className="text-primary italic font-serif">Aesthetic Weekly.</span>
                        </h2>
                        <p className="text-gray-400 text-lg font-light leading-relaxed">
                            Join 5,000+ health-conscious individuals receiving curated protocols
                            and clinical breakthroughs directly in their inbox.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="glass-dark p-2 rounded-full border border-white/5 flex items-center">
                            <input type="email" placeholder="Your professional email..." className="flex-1 bg-transparent px-8 py-4 text-white focus:outline-none text-sm placeholder:text-gray-600" />
                            <button className="px-10 py-4 rounded-full bg-secondary text-primary font-black uppercase tracking-widest text-[10px] hover:bg-white transition-all">
                                Join Now
                            </button>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
