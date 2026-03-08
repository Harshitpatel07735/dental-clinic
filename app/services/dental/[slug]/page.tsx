import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, CheckCircle2, Sparkles, Phone, ShieldCheck, Zap } from "lucide-react";
import { dentalServices, getServiceBySlug, allServices } from "@/data/services";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return dentalServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const service = getServiceBySlug(slug);
    if (!service) return {};
    return {
        title: `${service.title} | Elite Dental Protocol`,
        description: service.shortDescription,
    };
}

export default async function DentalServicePage({ params }: Props) {
    const { slug } = await params;
    const service = getServiceBySlug(slug);
    if (!service || service.category !== "dental") return notFound();

    const related = service.relatedSlugs
        .map((s) => allServices.find((a) => a.slug === s))
        .filter(Boolean);

    return (
        <div className="pt-32">
            {/* Cinematic Service Hero */}
            <SectionWrapper className="bg-background pb-0" noPadding>
                <div className="grid lg:grid-cols-2 gap-20 items-center px-4">
                    <div>
                        <MotionDivWrapper>
                            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-secondary/20 bg-secondary/5 mb-10">
                                <Sparkles size={18} className="text-secondary" />
                                <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">Odontology Masterclass</span>
                            </div>
                        </MotionDivWrapper>

                        <h1 className="text-5xl md:text-7xl font-heading font-black text-accent leading-[0.9] mb-8">
                            {service.title.split(" ").slice(0, -1).join(" ")} <br />
                            <span className="italic font-serif text-primary">{service.title.split(" ").pop()}</span>
                        </h1>

                        <p className="text-gray-400 text-xl font-light leading-relaxed mb-12 max-w-xl">
                            {service.fullDescription}
                        </p>

                        <div className="flex flex-wrap gap-8 mb-12">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Duration</p>
                                <p className="text-xl font-heading font-black text-accent">{service.duration}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Investment</p>
                                <p className="text-xl font-heading font-black text-secondary">{service.priceRange}</p>
                            </div>
                        </div>

                        <Link
                            href="/book-appointment"
                            className="group relative inline-flex items-center gap-4 px-12 py-6 rounded-full bg-accent text-white font-black uppercase tracking-widest text-xs overflow-hidden shadow-2xl transition-all"
                        >
                            <div className="absolute inset-x-0 bottom-0 h-0 bg-secondary group-hover:h-full transition-all duration-300" />
                            <Calendar size={20} className="relative z-10 group-hover:text-primary" />
                            <span className="relative z-10 group-hover:text-primary">Schedule Procedure</span>
                        </Link>
                    </div>

                    <div className="relative aspect-square rounded-[4rem] overflow-hidden shadow-2xl border border-accent/5">
                        <img src={service.image} alt={service.title} className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-tr from-accent/40 via-transparent to-transparent" />
                    </div>
                </div>
            </SectionWrapper>

            {/* Benefits - Luxury Cards */}
            <SectionWrapper className="bg-background">
                <SectionHeading
                    badge="Clinical Superiority"
                    title="The Elite Advantage"
                    subtitle="Discover why our protocols surpass conventional clinical standards."
                />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {service.benefits.map((b) => (
                        <div key={b} className="p-10 rounded-[3.5rem] bg-white border border-accent/5 shadow-xl flex gap-6 hover:border-secondary transition-all">
                            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                                <CheckCircle2 size={24} className="text-secondary" />
                            </div>
                            <p className="text-accent font-heading font-black text-lg leading-snug">{b}</p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* Step-by-Step Evolution */}
            <SectionWrapper className="bg-accent overflow-hidden">
                <SectionHeading
                    light
                    badge="The Protocol"
                    title="Clinical Journey"
                    subtitle="A scientific sequence designed for maximum precision and minimal discomfort."
                />
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {service.procedureSteps.map((step, i) => (
                        <div key={step.title} className="relative group">
                            <div className="text-8xl font-heading font-black text-white/5 absolute -top-12 -left-4 group-hover:text-secondary/10 transition-colors">{i + 1}</div>
                            <div className="relative z-10 space-y-4">
                                <h3 className="font-heading font-black text-2xl text-white tracking-tight">{step.title}</h3>
                                <p className="text-sm text-gray-500 font-light leading-relaxed">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </SectionWrapper>

            {/* Elite FAQs */}
            <SectionWrapper className="bg-background">
                <div className="max-w-4xl mx-auto">
                    <SectionHeading
                        badge="Inquiry Desk"
                        title="Common Queries"
                        subtitle="Addressing clinical and logistical considerations for your elite treatment."
                    />
                    <div className="space-y-6">
                        {service.faqs.map((faq) => (
                            <details key={faq.question} className="group p-8 rounded-[3rem] bg-white border border-accent/5 shadow-xl overflow-hidden cursor-pointer">
                                <summary className="font-heading font-black text-xl text-accent flex items-center justify-between list-none">
                                    {faq.question}
                                    <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center group-open:bg-secondary group-open:text-primary transition-all">
                                        <PlusIcon className="w-6 h-6 group-open:rotate-45 transition-transform" />
                                    </div>
                                </summary>
                                <div className="mt-8 pt-8 border-t border-accent/5 text-gray-400 font-light leading-relaxed">
                                    {faq.answer}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Related Concierge Extensions */}
            {related.length > 0 && (
                <SectionWrapper className="bg-accent/5">
                    <SectionHeading
                        badge="Synergy"
                        title="Complementary Care"
                        subtitle="Explore treatments that naturally extend and enhance your chosen protocol."
                    />
                    <div className="grid md:grid-cols-3 gap-8">
                        {related.map((r) => r && (
                            <Link
                                key={r.slug}
                                href={`/services/${r.category}/${r.slug}`}
                                className="group p-10 rounded-[3rem] bg-white border border-accent/5 hover:border-secondary shadow-xl transition-all flex flex-col h-full"
                            >
                                <div className="flex-1">
                                    <h3 className="font-heading font-black text-2xl text-accent group-hover:text-primary transition-colors mb-4">{r.title}</h3>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-secondary">{r.category}</p>
                                </div>
                                <div className="mt-12 flex items-center justify-between pt-8 border-t border-accent/5">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-accent/50">Details</span>
                                    <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </SectionWrapper>
            )}
        </div>
    );
}

function PlusIcon(props: any) {
    return (
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
    );
}

function MotionDivWrapper({ children }: { children: React.ReactNode }) {
    // This is a server component so no Framer Motion here, but we can pass classes or just simple divs
    return <div className="animate-fade-up">{children}</div>;
}
