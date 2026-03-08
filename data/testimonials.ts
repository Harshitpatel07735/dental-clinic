/** =============================================
 *  TESTIMONIALS DATA — Patient reviews
 *  ============================================= */

export interface Testimonial {
    id: number;
    name: string;
    image: string;
    treatment: string;
    category: "dental" | "dermatology";
    rating: number;
    quote: string;
    date: string;
}

export const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Priya Agarwal",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
        treatment: "Smile Makeover",
        category: "dental",
        rating: 5,
        quote: "Dr. Sharma completely transformed my smile with veneers. I couldn't be happier with the results — my confidence has skyrocketed! The entire team was so caring and professional throughout the process.",
        date: "2025-01-15",
    },
    {
        id: 2,
        name: "Arjun Mehta",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        treatment: "Dental Implants",
        category: "dental",
        rating: 5,
        quote: "After years with missing teeth, DentGlow gave me a perfect smile with implants. The procedure was painless and the results are incredible. I can eat and smile with full confidence now.",
        date: "2025-02-20",
    },
    {
        id: 3,
        name: "Sneha Reddy",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        treatment: "Acne Scar Treatment",
        category: "dermatology",
        rating: 5,
        quote: "Dr. Menon's acne scar treatment gave me clear skin I never thought possible. The combination of lasers and peels worked wonders. My skin has never looked this good!",
        date: "2024-12-10",
    },
    {
        id: 4,
        name: "Rahul Kapoor",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
        treatment: "Invisalign",
        category: "dental",
        rating: 5,
        quote: "Got Invisalign treatment from Dr. Kumar and the whole experience was seamless. No one even noticed I was wearing aligners! My teeth are perfectly aligned now.",
        date: "2025-01-28",
    },
    {
        id: 5,
        name: "Meera Nair",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
        treatment: "Anti-Aging Treatment",
        category: "dermatology",
        rating: 5,
        quote: "The Botox and filler treatment at DentGlow took 10 years off my face — naturally! Dr. Menon understood exactly what I wanted. The results are subtle yet dramatic.",
        date: "2024-11-05",
    },
    {
        id: 6,
        name: "Karthik Iyer",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        treatment: "Root Canal",
        category: "dental",
        rating: 5,
        quote: "I was terrified of root canals but Dr. Neha made it completely painless. The whole procedure was over before I knew it. Highly recommend DentGlow to anyone who's anxious about dental work!",
        date: "2025-02-14",
    },
    {
        id: 7,
        name: "Anita Desai",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
        treatment: "Hair Loss Treatment",
        category: "dermatology",
        rating: 4,
        quote: "Dr. Patel's PRP treatment has significantly reduced my hair fall. After 4 sessions, I can see new hair growth. The clinic's approach is thorough and results-oriented.",
        date: "2025-03-01",
    },
    {
        id: 8,
        name: "Sameer Khan",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face",
        treatment: "Teeth Whitening",
        category: "dental",
        rating: 5,
        quote: "Got my teeth whitened for my wedding and the results were amazing — 6 shades brighter in just one session! Everyone complimented my smile at the reception.",
        date: "2024-12-22",
    },
    {
        id: 9,
        name: "Divya Sharma",
        image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face",
        treatment: "Chemical Peel",
        category: "dermatology",
        rating: 5,
        quote: "My skin has never looked this radiant! The chemical peel treatment at DentGlow completely refreshed my complexion. The team really knows their craft.",
        date: "2025-01-05",
    },
    {
        id: 10,
        name: "Arun Joshi",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face",
        treatment: "Laser Hair Removal",
        category: "dermatology",
        rating: 4,
        quote: "After 5 sessions of laser hair removal, I've seen remarkable results. The procedure is quick and the staff is very professional. Definitely worth the investment.",
        date: "2025-02-08",
    },
];
