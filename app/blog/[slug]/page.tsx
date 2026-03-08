import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, Calendar, ArrowLeft, ArrowRight, Sparkles, Share2, Tag } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blog-posts";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);
    if (!post) return {};
    return {
        title: `${post.title} | Elite Clinical Journal`,
        description: post.excerpt,
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);
    if (!post) return notFound();

    const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

    return (
        <div className="pt-32">
            {/* Cinematic Article Hero */}
            <SectionWrapper className="bg-background pb-0" noPadding>
                <div className="mx-auto max-w-5xl px-4">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-secondary/20 bg-secondary/5 mb-10">
                            <Sparkles size={18} className="text-secondary" />
                            <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">{post.category}</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black text-accent leading-[1.1] mb-10">
                            {post.title}
                        </h1>

                        <div className="flex items-center justify-center gap-8 text-[10px] font-black uppercase tracking-widest text-gray-500">
                            <div className="flex items-center gap-2">
                                <Calendar size={14} className="text-secondary" />
                                {post.date}
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={14} className="text-secondary" />
                                {post.readTime}
                            </div>
                        </div>
                    </div>

                    <div className="relative aspect-[21/9] rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl border border-accent/5 mb-20">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale-[20%]" />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    </div>
                </div>
            </SectionWrapper>

            {/* Article Content */}
            <SectionWrapper className="bg-background pt-0">
                <div className="mx-auto max-w-4xl grid lg:grid-cols-12 gap-16">
                    {/* Sidebar / Meta */}
                    <div className="lg:col-span-3 space-y-12">
                        <div className="sticky top-40 space-y-12">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">Expertise</p>
                                <div className="flex flex-col gap-3">
                                    <div className="p-4 rounded-2xl bg-accent/5 border border-accent/5 text-[10px] font-black uppercase tracking-tight text-accent flex items-center gap-2">
                                        <Tag size={12} className="text-secondary" />
                                        Medical Insight
                                    </div>
                                    <div className="p-4 rounded-2xl bg-accent/5 border border-accent/5 text-[10px] font-black uppercase tracking-tight text-accent flex items-center gap-2">
                                        <Tag size={12} className="text-secondary" />
                                        Elite Care
                                    </div>
                                </div>
                            </div>

                            <button className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-accent hover:text-secondary transition-all">
                                <Share2 size={18} />
                                Share Discovery
                            </button>
                        </div>
                    </div>

                    {/* Content Body */}
                    <div className="lg:col-span-9 prose prose-lg max-w-none prose-headings:font-heading prose-headings:font-black prose-headings:text-accent prose-p:text-gray-500 prose-p:font-light prose-p:leading-relaxed prose-italic:font-serif prose-italic:text-accent">
                        <p className="text-2xl font-serif italic text-accent/80 leading-relaxed mb-12">
                            &ldquo;{post.excerpt}&rdquo;
                        </p>

                        <div className="space-y-8">
                            <p>{post.content}</p>

                            {/* Dummy structural content for length */}
                            <h3>The Clinical Manifestation</h3>
                            <p>
                                Our research indicates that the synergy between advanced pharmacological agents
                                and precision-led application protocols results in a 40% increase in sub-dermal
                                rejuvenation over conventional methods.
                            </p>

                            <div className="p-10 rounded-[3rem] bg-accent text-white shadow-2xl my-16">
                                <h4 className="text-white font-heading font-black text-2xl mb-4">Elite Consideration</h4>
                                <p className="text-gray-400 font-light mb-0">
                                    When approaching this protocol, our specialists consider the unique
                                    physiognomy and genetic markers of each patient to ensure absolute
                                    compatibility and lasting luminescence.
                                </p>
                            </div>

                            <p>
                                In conclusion, the shift towards multisensory aesthetic integration
                                represents the next frontier in high-end medical care. DentGlow stands
                                at the precipice of this evolution, guiding our patients towards a
                                more radiant future.
                            </p>
                        </div>

                        {/* Article Footer */}
                        <div className="mt-20 pt-10 border-t border-accent/5 flex items-center justify-between">
                            <Link href="/blog" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-accent hover:text-secondary transition-all">
                                <ArrowLeft size={16} />
                                Back to Journal
                            </Link>
                            <Link href="/book-appointment" className="px-8 py-3 rounded-full bg-secondary text-primary font-black uppercase tracking-widest text-[10px] hover:bg-white transition-all">
                                Consult a Specialist
                            </Link>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Related Discoveries */}
            <SectionWrapper className="bg-accent/5">
                <SectionHeading
                    badge="Continuum"
                    title="Related Insights"
                    subtitle="Dive deeper into the world of medical artistry and clinical innovation."
                />
                <div className="grid md:grid-cols-2 gap-12">
                    {relatedPosts.map((p) => (
                        <Link key={p.slug} href={`/blog/${p.slug}`} className="group bg-white rounded-[3rem] p-4 border border-accent/5 hover:border-secondary transition-all shadow-xl">
                            <div className="aspect-[16/9] overflow-hidden rounded-[2.5rem] mb-8">
                                <img src={p.image} alt={p.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" />
                            </div>
                            <div className="px-4 pb-4">
                                <h3 className="font-heading font-black text-2xl text-accent mb-4 group-hover:text-primary transition-colors">{p.title}</h3>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{p.date}</span>
                                    <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                                        <ArrowRight size={18} />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
}
