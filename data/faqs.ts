/** =============================================
 *  FAQ DATA — Grouped by category
 *  ============================================= */

export interface FAQ {
    question: string;
    answer: string;
}

export interface FAQCategory {
    title: string;
    slug: string;
    faqs: FAQ[];
}

export const faqCategories: FAQCategory[] = [
    {
        title: "General Questions",
        slug: "general",
        faqs: [
            { question: "What services does DentGlow Clinic offer?", answer: "We offer comprehensive dental and dermatology services under one roof, including general dentistry, cosmetic procedures, orthodontics, implants, acne treatment, anti-aging, laser hair removal, and much more." },
            { question: "Do I need to book an appointment or can I walk in?", answer: "While we accept walk-ins, we strongly recommend booking an appointment to ensure minimal wait times and dedicated attention." },
            { question: "What are your clinic hours?", answer: "We are open Monday to Saturday, 9:00 AM to 8:00 PM. We are closed on Sundays." },
            { question: "Is parking available at the clinic?", answer: "Yes, we have dedicated parking space for our patients. Valet parking assistance is also available." },
            { question: "Do you offer consultations for first-time patients?", answer: "Yes! We offer complimentary initial consultations for first-time patients to discuss your concerns and treatment options." },
            { question: "Are your doctors board-certified?", answer: "Yes, all our specialists are board-certified with extensive training from premier institutions in India and abroad." },
        ],
    },
    {
        title: "Dental Procedures",
        slug: "dental",
        faqs: [
            { question: "How often should I visit the dentist?", answer: "We recommend visiting every 6 months for routine checkups and cleanings to maintain optimal oral health." },
            { question: "Does teeth whitening damage enamel?", answer: "Professional teeth whitening is safe and does not damage tooth enamel when performed by qualified dentists." },
            { question: "How long do dental implants last?", answer: "With proper care and oral hygiene, dental implants can last a lifetime. The crown may need replacement after 10-15 years." },
            { question: "Is Invisalign suitable for adults?", answer: "Absolutely! Invisalign works great for adults of all ages. Many of our patients are working professionals who prefer the discreet option." },
            { question: "What should I do in a dental emergency?", answer: "Call us immediately at our emergency line. We offer same-day emergency appointments for urgent dental issues." },
            { question: "Are dental X-rays safe?", answer: "Yes, we use digital X-rays that emit up to 90% less radiation than traditional X-rays. They are completely safe." },
        ],
    },
    {
        title: "Dermatology Procedures",
        slug: "dermatology",
        faqs: [
            { question: "How long does laser hair removal take?", answer: "Session times vary by area: upper lip takes 10-15 minutes, underarms 15-20 minutes, and full legs 45-60 minutes." },
            { question: "Is Botox safe?", answer: "Botox is FDA-approved and has been safely used for cosmetic purposes for over 20 years. When administered by trained professionals, it is very safe." },
            { question: "Can acne scars be completely removed?", answer: "While complete removal depends on scar type and depth, significant improvement (70-90%) is achievable with our advanced treatments." },
            { question: "How many PRP sessions will I need?", answer: "Typically 3-4 sessions spaced 4 weeks apart for initial treatment, followed by maintenance sessions every 4-6 months." },
            { question: "What is the downtime for chemical peels?", answer: "Light peels have no downtime. Medium peels may require 3-5 days. Deep peels need 7-14 days of recovery." },
            { question: "Can dark circles be treated?", answer: "Yes! Depending on the cause, we use fillers, PRP, chemical peels, or laser treatments to effectively reduce dark circles." },
        ],
    },
    {
        title: "Appointments & Booking",
        slug: "appointments",
        faqs: [
            { question: "How do I book an appointment?", answer: "You can book online through our website, call us, or send a WhatsApp message. We'll confirm your appointment within 2 hours." },
            { question: "Can I choose my doctor?", answer: "Yes, you can select your preferred doctor when booking. You can also opt for 'Any Available' for the earliest slot." },
            { question: "What if I need to cancel or reschedule?", answer: "You can cancel or reschedule your appointment up to 4 hours before the scheduled time at no charge." },
            { question: "How early should I arrive?", answer: "We recommend arriving 10-15 minutes early to complete any paperwork, especially for first-time visits." },
            { question: "Do you offer virtual consultations?", answer: "Yes, we offer video consultations for initial assessments and follow-up appointments. Book online or call us." },
            { question: "Can I book appointments for family members?", answer: "Absolutely! You can book appointments for your family members and we offer family discount packages." },
        ],
    },
    {
        title: "Insurance & Payments",
        slug: "payments",
        faqs: [
            { question: "Do you accept health insurance?", answer: "Yes, we accept all major health insurance plans. Please inform us about your insurance when booking so we can verify coverage." },
            { question: "What payment methods do you accept?", answer: "We accept cash, all major credit/debit cards, UPI, net banking, and EMI options for eligible treatments." },
            { question: "Do you offer EMI options?", answer: "Yes, we offer 0% EMI for 3-12 months on treatments above ₹10,000 through select credit cards and finance partners." },
            { question: "Is there a consultation fee?", answer: "First-time consultations are complimentary. Follow-up consultations may have a nominal fee that is adjustable against treatment." },
            { question: "Can I get a cost estimate before treatment?", answer: "Absolutely! We provide detailed treatment plans with transparent cost estimates before beginning any procedure." },
            { question: "Do you offer package deals?", answer: "Yes, we offer package deals for multi-session treatments like laser hair removal, acne treatment, and orthodontics." },
        ],
    },
    {
        title: "Post-Treatment Care",
        slug: "aftercare",
        faqs: [
            { question: "What should I do after a dental procedure?", answer: "You'll receive detailed aftercare instructions. Generally, avoid hard foods for 24 hours and take prescribed medications as directed." },
            { question: "How do I care for my skin after a chemical peel?", answer: "Avoid sun exposure, use prescribed moisturizer, don't pick at peeling skin, and apply sunscreen (SPF 50+) diligently." },
            { question: "When can I resume normal activities after treatment?", answer: "Most dental and dermatology procedures have minimal to no downtime. We'll give specific guidance based on your treatment." },
            { question: "What if I experience discomfort after treatment?", answer: "Mild discomfort is normal. Take prescribed medications, use ice packs if recommended, and call us if symptoms persist." },
            { question: "How do I maintain my results?", answer: "Follow our aftercare guide, attend scheduled follow-ups, maintain good hygiene, and follow the recommended maintenance schedule." },
            { question: "Will I need follow-up visits?", answer: "Most treatments include follow-up visits as part of the treatment plan. We'll schedule these during your initial visit." },
        ],
    },
];
