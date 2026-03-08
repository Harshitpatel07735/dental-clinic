"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Stethoscope,
    Sparkles,
    CheckCircle2,
    Calendar,
    User,
    Clock,
    ChevronLeft,
    ChevronRight,
    PartyPopper,
} from "lucide-react";
import { toast } from "sonner";
import { dentalServices, dermatologyServices } from "@/data/services";
import { doctors } from "@/data/doctors";
import { generateBookingRef } from "@/lib/utils";

const steps = [
    "Department",
    "Service",
    "Doctor",
    "Date & Time",
    "Your Info",
    "Confirm",
];

const timeSlots = {
    Morning: ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"],
    Afternoon: ["12:00 PM", "12:30 PM", "1:00 PM", "2:00 PM", "2:30 PM", "3:00 PM"],
    Evening: ["4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "7:00 PM"],
};

interface FormData {
    department: string;
    service: string;
    doctor: string;
    date: string;
    time: string;
    fullName: string;
    phone: string;
    email: string;
    age: string;
    gender: string;
    firstVisit: string;
    concern: string;
    hearAboutUs: string;
    agreeTerms: boolean;
}

export default function BookAppointmentPage() {
    const [step, setStep] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [bookingRef, setBookingRef] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const [form, setForm] = useState<FormData>({
        department: "",
        service: "",
        doctor: "",
        date: "",
        time: "",
        fullName: "",
        phone: "",
        email: "",
        age: "",
        gender: "",
        firstVisit: "",
        concern: "",
        hearAboutUs: "",
        agreeTerms: false,
    });

    const update = (key: keyof FormData, value: string | boolean) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: "" }));
    };

    const validateStep = (): boolean => {
        const newErrors: Record<string, string> = {};
        switch (step) {
            case 0:
                if (!form.department) newErrors.department = "Please select a department";
                break;
            case 1:
                if (!form.service) newErrors.service = "Please select a service";
                break;
            case 2:
                if (!form.doctor) newErrors.doctor = "Please select a doctor";
                break;
            case 3:
                if (!form.date) newErrors.date = "Please select a date";
                if (!form.time) newErrors.time = "Please select a time slot";
                break;
            case 4:
                if (!form.fullName || form.fullName.length < 2) newErrors.fullName = "Name is required";
                if (!form.phone || form.phone.length < 10) newErrors.phone = "Valid phone is required";
                if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Valid email is required";
                if (!form.age) newErrors.age = "Age is required";
                if (!form.gender) newErrors.gender = "Please select gender";
                if (!form.firstVisit) newErrors.firstVisit = "Please select";
                break;
            case 5:
                if (!form.agreeTerms) newErrors.agreeTerms = "You must agree to the terms";
                break;
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const nextStep = () => {
        if (validateStep()) setStep((s) => Math.min(s + 1, 5));
    };
    const prevStep = () => setStep((s) => Math.max(s - 1, 0));

    const handleSubmit = async () => {
        if (!validateStep()) return;
        setIsSubmitting(true);
        try {
            const res = await fetch("/api/appointment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (res.ok) {
                const ref = generateBookingRef();
                setBookingRef(ref);
                setSubmitted(true);
                toast.success("Appointment booked successfully! 🎉");
            } else {
                toast.error("Failed to book appointment. Please try again.");
            }
        } catch {
            toast.error("Network error. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Get filtered services and doctors based on selection
    const services = form.department === "dental" ? dentalServices : form.department === "dermatology" ? dermatologyServices : [];
    const filteredDoctors = form.department
        ? doctors.filter((d) => d.department === form.department || d.department === "both")
        : doctors;

    // Generate available dates (next 30 days, no Sundays)
    const getAvailableDates = () => {
        const dates: string[] = [];
        const today = new Date();
        for (let i = 1; i <= 30; i++) {
            const d = new Date(today);
            d.setDate(today.getDate() + i);
            if (d.getDay() !== 0) { // Skip Sundays
                dates.push(d.toISOString().split("T")[0]);
            }
        }
        return dates;
    };

    if (submitted) {
        return (
            <div className="pt-20 min-h-screen flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-lg mx-auto text-center p-8"
                >
                    <div className="w-20 h-20 rounded-full bg-success-light flex items-center justify-center mx-auto mb-6">
                        <PartyPopper size={40} className="text-success" />
                    </div>
                    <h1 className="font-heading font-extrabold text-3xl text-accent mb-3">
                        Appointment Booked! 🎉
                    </h1>
                    <p className="text-gray-500 mb-6">
                        We will confirm your appointment via SMS/WhatsApp/Email within 2 hours.
                    </p>
                    <div className="p-6 rounded-2xl bg-muted border border-border/50 text-left space-y-3 mb-6">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Booking Ref:</span>
                            <span className="font-bold text-primary">{bookingRef}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Department:</span>
                            <span className="font-medium text-accent capitalize">{form.department}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Service:</span>
                            <span className="font-medium text-accent">{form.service}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Date:</span>
                            <span className="font-medium text-accent">
                                {new Date(form.date).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                            </span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Time:</span>
                            <span className="font-medium text-accent">{form.time}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Patient:</span>
                            <span className="font-medium text-accent">{form.fullName}</span>
                        </div>
                    </div>
                    <a
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark transition-all"
                    >
                        Back to Home
                    </a>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="pt-20 min-h-screen bg-muted">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
                <div className="text-center mb-8">
                    <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-accent mb-2">
                        Book Your Appointment
                    </h1>
                    <p className="text-gray-500">Fill in the details below and we&apos;ll get back to you shortly.</p>
                </div>

                {/* Progress stepper */}
                <div className="flex items-center justify-between mb-10 px-4">
                    {steps.map((s, i) => (
                        <div key={s} className="flex items-center">
                            <div className="flex flex-col items-center">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${i < step
                                            ? "bg-success text-white"
                                            : i === step
                                                ? "bg-primary text-white shadow-lg shadow-primary/25"
                                                : "bg-white text-gray-400 border border-border"
                                        }`}
                                >
                                    {i < step ? <CheckCircle2 size={18} /> : i + 1}
                                </div>
                                <span className="text-[10px] text-gray-400 mt-1 hidden sm:block">{s}</span>
                            </div>
                            {i < steps.length - 1 && (
                                <div className={`h-0.5 w-8 sm:w-16 mx-1 ${i < step ? "bg-success" : "bg-border"}`} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Form card */}
                <div className="bg-white rounded-3xl shadow-xl border border-border/50 p-6 sm:p-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* STEP 0: Department */}
                            {step === 0 && (
                                <div>
                                    <h2 className="font-heading font-bold text-xl text-accent mb-6">Select Department</h2>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {[
                                            { value: "dental", icon: Stethoscope, label: "Dental", desc: "Teeth, gums, and oral health" },
                                            { value: "dermatology", icon: Sparkles, label: "Dermatology", desc: "Skin, hair, and nail care" },
                                        ].map((dept) => (
                                            <button
                                                key={dept.value}
                                                onClick={() => {
                                                    update("department", dept.value);
                                                    update("service", "");
                                                    update("doctor", "");
                                                }}
                                                className={`p-6 rounded-2xl border-2 text-left transition-all ${form.department === dept.value
                                                        ? "border-primary bg-primary-light/50 shadow-lg"
                                                        : "border-border hover:border-primary/50"
                                                    }`}
                                            >
                                                <dept.icon size={32} className="text-primary mb-3" />
                                                <h3 className="font-heading font-bold text-accent text-lg">{dept.label}</h3>
                                                <p className="text-sm text-gray-500">{dept.desc}</p>
                                            </button>
                                        ))}
                                    </div>
                                    {errors.department && <p className="text-destructive text-sm mt-2">{errors.department}</p>}
                                </div>
                            )}

                            {/* STEP 1: Service */}
                            {step === 1 && (
                                <div>
                                    <h2 className="font-heading font-bold text-xl text-accent mb-6">Select Service</h2>
                                    <div className="grid sm:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
                                        {services.map((s) => (
                                            <button
                                                key={s.slug}
                                                onClick={() => update("service", s.title)}
                                                className={`p-4 rounded-2xl border-2 text-left transition-all ${form.service === s.title
                                                        ? "border-primary bg-primary-light/50"
                                                        : "border-border hover:border-primary/50"
                                                    }`}
                                            >
                                                <h3 className="font-heading font-bold text-accent text-sm">{s.title}</h3>
                                                <p className="text-xs text-gray-400 mt-1">{s.duration} · {s.priceRange}</p>
                                            </button>
                                        ))}
                                    </div>
                                    {errors.service && <p className="text-destructive text-sm mt-2">{errors.service}</p>}
                                </div>
                            )}

                            {/* STEP 2: Doctor */}
                            {step === 2 && (
                                <div>
                                    <h2 className="font-heading font-bold text-xl text-accent mb-6">Select Doctor (Optional)</h2>
                                    <div className="space-y-3">
                                        <button
                                            onClick={() => update("doctor", "Any Available")}
                                            className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${form.doctor === "Any Available"
                                                    ? "border-primary bg-primary-light/50"
                                                    : "border-border hover:border-primary/50"
                                                }`}
                                        >
                                            <h3 className="font-heading font-bold text-accent">Any Available Doctor</h3>
                                            <p className="text-xs text-gray-400">We&apos;ll assign the earliest available specialist</p>
                                        </button>
                                        {filteredDoctors.map((d) => (
                                            <button
                                                key={d.slug}
                                                onClick={() => update("doctor", d.name)}
                                                className={`w-full p-4 rounded-2xl border-2 text-left flex items-center gap-4 transition-all ${form.doctor === d.name
                                                        ? "border-primary bg-primary-light/50"
                                                        : "border-border hover:border-primary/50"
                                                    }`}
                                            >
                                                <img src={d.image} alt={d.name} className="w-12 h-12 rounded-full object-cover" />
                                                <div>
                                                    <h3 className="font-heading font-bold text-accent text-sm">{d.name}</h3>
                                                    <p className="text-xs text-gray-400">{d.specialization} · {d.experience}yr exp</p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                    {errors.doctor && <p className="text-destructive text-sm mt-2">{errors.doctor}</p>}
                                </div>
                            )}

                            {/* STEP 3: Date & Time */}
                            {step === 3 && (
                                <div>
                                    <h2 className="font-heading font-bold text-xl text-accent mb-6">Select Date & Time</h2>
                                    <div className="mb-6">
                                        <label className="block text-sm font-medium text-accent mb-2">
                                            <Calendar size={16} className="inline mr-1" />
                                            Select Date
                                        </label>
                                        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 max-h-[200px] overflow-y-auto">
                                            {getAvailableDates().map((d) => {
                                                const date = new Date(d);
                                                return (
                                                    <button
                                                        key={d}
                                                        onClick={() => update("date", d)}
                                                        className={`p-2 rounded-xl text-center transition-all ${form.date === d
                                                                ? "bg-primary text-white"
                                                                : "bg-muted text-gray-600 hover:bg-primary-light"
                                                            }`}
                                                    >
                                                        <div className="text-[10px]">
                                                            {date.toLocaleDateString("en-IN", { weekday: "short" })}
                                                        </div>
                                                        <div className="font-bold text-sm">{date.getDate()}</div>
                                                        <div className="text-[10px]">
                                                            {date.toLocaleDateString("en-IN", { month: "short" })}
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        {errors.date && <p className="text-destructive text-sm mt-1">{errors.date}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-accent mb-2">
                                            <Clock size={16} className="inline mr-1" />
                                            Select Time
                                        </label>
                                        {Object.entries(timeSlots).map(([period, slots]) => (
                                            <div key={period} className="mb-4">
                                                <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">{period}</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {slots.map((t) => (
                                                        <button
                                                            key={t}
                                                            onClick={() => update("time", t)}
                                                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${form.time === t
                                                                    ? "bg-primary text-white"
                                                                    : "bg-muted text-gray-600 hover:bg-primary-light"
                                                                }`}
                                                        >
                                                            {t}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                        {errors.time && <p className="text-destructive text-sm mt-1">{errors.time}</p>}
                                    </div>
                                </div>
                            )}

                            {/* STEP 4: Patient Info */}
                            {step === 4 && (
                                <div>
                                    <h2 className="font-heading font-bold text-xl text-accent mb-6">
                                        <User size={20} className="inline mr-2" />
                                        Patient Information
                                    </h2>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-accent mb-1">Full Name *</label>
                                            <input
                                                type="text"
                                                value={form.fullName}
                                                onChange={(e) => update("fullName", e.target.value)}
                                                placeholder="Enter your full name"
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:border-primary"
                                            />
                                            {errors.fullName && <p className="text-destructive text-xs mt-1">{errors.fullName}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-accent mb-1">Phone Number *</label>
                                            <input
                                                type="tel"
                                                value={form.phone}
                                                onChange={(e) => update("phone", e.target.value)}
                                                placeholder="+91 98765 43210"
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:border-primary"
                                            />
                                            {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-accent mb-1">Email *</label>
                                            <input
                                                type="email"
                                                value={form.email}
                                                onChange={(e) => update("email", e.target.value)}
                                                placeholder="you@example.com"
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:border-primary"
                                            />
                                            {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-accent mb-1">Age *</label>
                                            <input
                                                type="number"
                                                value={form.age}
                                                onChange={(e) => update("age", e.target.value)}
                                                placeholder="25"
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:border-primary"
                                            />
                                            {errors.age && <p className="text-destructive text-xs mt-1">{errors.age}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-accent mb-1">Gender *</label>
                                            <select
                                                value={form.gender}
                                                onChange={(e) => update("gender", e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:border-primary"
                                            >
                                                <option value="">Select</option>
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                                <option value="other">Other</option>
                                                <option value="prefer-not-to-say">Prefer not to say</option>
                                            </select>
                                            {errors.gender && <p className="text-destructive text-xs mt-1">{errors.gender}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-accent mb-1">First Visit? *</label>
                                            <div className="flex gap-3 mt-2">
                                                {["yes", "no"].map((v) => (
                                                    <button
                                                        key={v}
                                                        type="button"
                                                        onClick={() => update("firstVisit", v)}
                                                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all capitalize ${form.firstVisit === v
                                                                ? "bg-primary text-white"
                                                                : "bg-muted text-gray-500 border border-border"
                                                            }`}
                                                    >
                                                        {v}
                                                    </button>
                                                ))}
                                            </div>
                                            {errors.firstVisit && <p className="text-destructive text-xs mt-1">{errors.firstVisit}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-accent mb-1">How did you hear about us?</label>
                                            <select
                                                value={form.hearAboutUs}
                                                onChange={(e) => update("hearAboutUs", e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:border-primary"
                                            >
                                                <option value="">Select</option>
                                                <option value="google">Google Search</option>
                                                <option value="instagram">Instagram</option>
                                                <option value="facebook">Facebook</option>
                                                <option value="friend">Friend/Family</option>
                                                <option value="doctor">Doctor Referral</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-accent mb-1">Describe your concern (optional)</label>
                                            <textarea
                                                value={form.concern}
                                                onChange={(e) => update("concern", e.target.value)}
                                                rows={3}
                                                placeholder="Brief description of your concern..."
                                                className="w-full px-4 py-3 rounded-xl border border-border bg-muted text-sm focus:outline-none focus:border-primary resize-none"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* STEP 5: Review & Confirm */}
                            {step === 5 && (
                                <div>
                                    <h2 className="font-heading font-bold text-xl text-accent mb-6">Review & Confirm</h2>
                                    <div className="space-y-3 p-6 rounded-2xl bg-muted border border-border/50 mb-6">
                                        {[
                                            { label: "Department", value: form.department },
                                            { label: "Service", value: form.service },
                                            { label: "Doctor", value: form.doctor },
                                            {
                                                label: "Date",
                                                value: form.date
                                                    ? new Date(form.date).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
                                                    : "",
                                            },
                                            { label: "Time", value: form.time },
                                            { label: "Name", value: form.fullName },
                                            { label: "Phone", value: form.phone },
                                            { label: "Email", value: form.email },
                                        ].map((item) => (
                                            <div key={item.label} className="flex justify-between text-sm">
                                                <span className="text-gray-400">{item.label}:</span>
                                                <span className="font-medium text-accent capitalize">{item.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={form.agreeTerms}
                                            onChange={(e) => update("agreeTerms", e.target.checked)}
                                            className="mt-1 w-4 h-4 rounded border-border text-primary focus:ring-primary"
                                        />
                                        <span className="text-sm text-gray-500">
                                            I agree to the{" "}
                                            <a href="/terms-of-service" className="text-primary hover:underline" target="_blank">
                                                Terms of Service
                                            </a>{" "}
                                            and{" "}
                                            <a href="/privacy-policy" className="text-primary hover:underline" target="_blank">
                                                Privacy Policy
                                            </a>
                                        </span>
                                    </label>
                                    {errors.agreeTerms && <p className="text-destructive text-sm mt-1">{errors.agreeTerms}</p>}
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation buttons */}
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                        {step > 0 && (
                            <button
                                onClick={prevStep}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-gray-600 hover:bg-muted transition-colors text-sm font-medium"
                            >
                                <ChevronLeft size={16} />
                                Back
                            </button>
                        )}
                        <div className="ml-auto">
                            {step < 5 ? (
                                <button
                                    onClick={nextStep}
                                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark transition-all text-sm shadow-lg shadow-primary/25"
                                >
                                    Next
                                    <ChevronRight size={16} />
                                </button>
                            ) : (
                                <button
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    className="flex items-center gap-2 px-8 py-3 rounded-full bg-success text-white font-bold hover:bg-green-600 transition-all text-sm shadow-lg shadow-success/25 disabled:opacity-50"
                                >
                                    {isSubmitting ? "Booking..." : "Confirm Appointment"}
                                    <CheckCircle2 size={18} />
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
