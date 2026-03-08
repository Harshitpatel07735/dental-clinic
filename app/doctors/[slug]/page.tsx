import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, GraduationCap, Award, Star, Briefcase, Clock, Sparkles, Phone, ArrowRight } from "lucide-react";
import { doctors, getDoctorBySlug } from "@/data/doctors";
import { testimonials } from "@/data/testimonials";
import { SectionHeading, SectionWrapper, AnimatedItem } from "@/components/shared/SectionComponents";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const doc = getDoctorBySlug(slug);
    if (!doc) return {};
    return {
        title: `${doc.name} | Elite Clinical Master`,
        description: `${doc.name} — ${doc.specialization} at DentGlow Elite. ${doc.experience}+ years of aesthetic precision.`,
    };
}

export default async function DoctorProfilePage({ params }: Props) {
    const { slug } = await params;
    const doc = getDoctorBySlug(slug);
    if (!doc) return notFound();

    const relatedTestimonials = testimonials
        .filter((t) => t.category === (doc.department === "both" ? "dental" : doc.department))
        .slice(0, 3);

    return (
        <div className="pt-32">
            <SectionWrapper className="bg-background">
                <div className="grid lg:grid-cols-12 gap-16 items-start">
                    {/* Left: Cinematic Portrait & Fixed Info */}
                    <div className="lg:col-span-5 sticky top-40">
                        <div className="relative aspect-[3/4] rounded-[4rem] overflow-hidden shadow-2xl border border-accent/5 mb-12 transform hover:scale-[1.02] transition-transform duration-700">
                            <img src={doc.image} alt={doc.name} className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-accent/60 via-transparent to-transparent" />
                            <div className="absolute bottom-10 left-10">
                                <div className="glass-dark px-6 py-2 rounded-full flex items-center gap-3">
                                    <Sparkles size={16} className="text-secondary" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Master of Aesthetics</span>
                                </div>
                            </div>
                        </div>

                        <div className="glass shadow-2xl p-10 rounded-[3rem] border border-accent/5 space-y-8">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Experience</p>
                                    <p className="text-lg font-heading font-black text-accent">{doc.experience}+ Years</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Clinical Focus</p>
                                    <p className="text-lg font-heading font-black text-accent capitalize">{doc.department}</p>
                                </div>
                            </div>

                            <div className="pt-8 border-t border-accent/5">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Prime Availability</p>
                                <div className="flex flex-wrap gap-2">
                                    {doc.availableDays.map(day => (
                                        <span key={day} className="px-4 py-2 rounded-xl bg-accent/5 text-[10px] font-black uppercase tracking-tighter text-accent border border-accent/5">{day}</span>
                                    ))}
                                </div>
                            </div>

                            <Link
                                href="/book-appointment"
                                className="group w-full py-6 rounded-full bg-secondary text-primary font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-xl hover:bg-white transition-all overflow-hidden relative"
                            >
                                <Calendar size={20} className="relative z-10" />
                                <span className="relative z-10">Reserve Consultation</span>
                            </Link>
                        </div>
                    </div>

                    {/* Right: Detailed Journey */}
                    <div className="lg:col-span-7 space-y-20">
                        <div>
                            <span className="text-primary font-black text-[11px] uppercase tracking-[0.4em] mb-4 block">
                                {doc.specialization}
                            </span>
                            <h1 className="text-5xl md:text-7xl font-heading font-black text-accent leading-[0.9] mb-8">
                                {doc.name.split(" ").slice(0, -1).join(" ")} <br />
                                <span className="italic font-serif text-primary">{doc.name.split(" ").pop()}</span>
                            </h1>
                            <p className="text-gray-500 text-xl font-light leading-relaxed mb-6 italic">
                                &ldquo;{doc.degree}&rdquo;
                            </p>
                            <p className="text-gray-400 text-lg font-light leading-relaxed max-w-2xl">
                                {doc.fullBio}
                            </p>
                        </div>

                        {/* Expertise Cards */}
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="p-10 rounded-[3rem] bg-accent text-white shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />
                                <GraduationCap size={40} className="text-secondary mb-8" />
                                <h3 className="font-heading font-black text-2xl mb-6">Expertise Protocols</h3>
                                <ul className="space-y-4">
                                    {doc.expertise.map((exp) => (
                                        <li key={exp} className="flex items-center gap-3 text-sm text-gray-400 group">
                                            <div className="w-1.5 h-1.5 rounded-full bg-secondary group-hover:scale-150 transition-transform" />
                                            {exp}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-10 rounded-[3rem] bg-white border border-accent/5 shadow-2xl">
                                <Award size={40} className="text-secondary mb-8" />
                                <h3 className="font-heading font-black text-2xl text-accent mb-6">Honors & Awards</h3>
                                <div className="space-y-6">
                                    {doc.achievements.map((ach) => (
                                        <div key={ach} className="flex gap-4 group">
                                            <Award size={18} className="text-secondary shrink-0 group-hover:rotate-12 transition-transform" />
                                            <span className="text-sm text-gray-500 font-light italic leading-snug">{ach}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Education Scroll */}
                        <div>
                            <h3 className="text-primary font-black text-xs uppercase tracking-[0.4em] mb-10">Academic Lineage</h3>
                            <div className="space-y-4">
                                {doc.education.map((edu, i) => (
                                    <div key={edu} className="flex items-center justify-between p-6 rounded-2xl bg-accent/5 border border-accent/5 hover:bg-accent hover:text-white transition-all group">
                                        <span className="text-sm font-medium">{edu}</span>
                                        <ArrowRight size={18} className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Patient Reflections */}
                        {relatedTestimonials.length > 0 && (
                            <div className="pt-20 border-t border-accent/5">
                                <h3 className="font-heading font-black text-3xl text-accent mb-12">Patient Reflections</h3>
                                <div className="space-y-8">
                                    {relatedTestimonials.map((t) => (
                                        <div key={t.id} className="p-10 rounded-[3rem] glass border border-accent/5 shadow-xl relative overflow-hidden">
                                            <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-full blur-2xl" />
                                            <div className="flex gap-1 mb-6">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={14} className="fill-secondary text-secondary" />
                                                ))}
                                            </div>
                                            <p className="text-xl font-serif italic text-accent/80 leading-relaxed mb-8">&ldquo;{t.quote}&rdquo;</p>
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center font-black text-secondary text-[10px]">{t.name[0]}</div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{t.name} · Verified Elite Case</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
