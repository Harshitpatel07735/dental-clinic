/** =============================================
 *  CLINIC INFORMATION — Edit this file to
 *  customize all clinic details site-wide.
 *  ============================================= */

export const CLINIC = {
    name: "DentGlow",
    tagline: "Dental & Dermatology Clinic",
    fullName: "DentGlow — Dental & Dermatology Clinic",
    description:
        "Premium dental and dermatology care under one roof. Board-certified specialists, state-of-the-art technology, and personalized treatment plans for your smile and skin.",
    phone: "+919876543210",
    phoneDisplay: "+91 98765 43210",
    email: "info@dentglow.com",
    address: "42, MG Road, Sector 18, Noida, Uttar Pradesh 201301, India",
    addressShort: "42, MG Road, Sector 18, Noida",
    mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.123456789!2d77.321!3d28.5705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM0JzEzLjgiTiA3N8KwMTknMTUuNiJF!5e0!3m2!1sen!2sin!4v1234567890",
    whatsappNumber: "919876543210",
    whatsappMessage:
        "Hi! I'd like to book an appointment at DentGlow Clinic.",

    hours: [
        { day: "Monday", time: "9:00 AM – 8:00 PM", open: true },
        { day: "Tuesday", time: "9:00 AM – 8:00 PM", open: true },
        { day: "Wednesday", time: "9:00 AM – 8:00 PM", open: true },
        { day: "Thursday", time: "9:00 AM – 8:00 PM", open: true },
        { day: "Friday", time: "9:00 AM – 8:00 PM", open: true },
        { day: "Saturday", time: "9:00 AM – 6:00 PM", open: true },
        { day: "Sunday", time: "Closed", open: false },
    ],

    social: {
        instagram: "https://instagram.com/dentglow",
        facebook: "https://facebook.com/dentglow",
        youtube: "https://youtube.com/@dentglow",
        linkedin: "https://linkedin.com/company/dentglow",
        google: "https://g.page/dentglow",
    },

    stats: {
        patients: 5000,
        experience: 15,
        procedures: 12000,
        awards: 25,
    },
};

export const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
        label: "Services",
        href: "/services",
        children: [
            {
                group: "Dental",
                href: "/services/dental",
                items: [
                    { label: "General Dentistry", href: "/services/dental/general-dentistry" },
                    { label: "Cosmetic Dentistry", href: "/services/dental/cosmetic-dentistry" },
                    { label: "Orthodontics", href: "/services/dental/orthodontics" },
                    { label: "Dental Implants", href: "/services/dental/dental-implants" },
                    { label: "Root Canal", href: "/services/dental/root-canal-treatment" },
                    { label: "Teeth Whitening", href: "/services/dental/teeth-whitening" },
                    { label: "Pediatric Dentistry", href: "/services/dental/pediatric-dentistry" },
                    { label: "Oral Surgery", href: "/services/dental/oral-surgery" },
                ],
            },
            {
                group: "Dermatology",
                href: "/services/dermatology",
                items: [
                    { label: "Acne Treatment", href: "/services/dermatology/acne-treatment" },
                    { label: "Anti-Aging", href: "/services/dermatology/anti-aging" },
                    { label: "Laser Hair Removal", href: "/services/dermatology/laser-hair-removal" },
                    { label: "Chemical Peels", href: "/services/dermatology/chemical-peels" },
                    { label: "Pigmentation", href: "/services/dermatology/pigmentation-treatment" },
                    { label: "PRP Therapy", href: "/services/dermatology/prp-therapy" },
                    { label: "Mole Removal", href: "/services/dermatology/mole-removal" },
                    { label: "Hair Loss", href: "/services/dermatology/hair-loss-treatment" },
                    { label: "Psoriasis & Eczema", href: "/services/dermatology/psoriasis-eczema" },
                ],
            },
        ],
    },
    { label: "Our Doctors", href: "/doctors" },
    { label: "Gallery", href: "/gallery" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
];
