/** =============================================
 *  DOCTORS DATA — All clinic doctors/specialists
 *  ============================================= */

export interface Doctor {
    slug: string;
    name: string;
    degree: string;
    specialization: string;
    department: "dental" | "dermatology" | "both";
    experience: number;
    image: string;
    shortBio: string;
    fullBio: string;
    education: string[];
    expertise: string[];
    achievements: string[];
    availableDays: string[];
}

export const doctors: Doctor[] = [
    {
        slug: "dr-ananya-sharma",
        name: "Dr. Ananya Sharma",
        degree: "BDS, MDS (Prosthodontics)",
        specialization: "Cosmetic & Implant Dentistry",
        department: "dental",
        experience: 18,
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop&crop=face",
        shortBio: "Lead dental surgeon with 18 years of experience in cosmetic and implant dentistry.",
        fullBio:
            "Dr. Ananya Sharma is a highly acclaimed prosthodontist and our lead dental surgeon. With over 18 years of clinical experience, she specializes in cosmetic smile makeovers, dental implants, and full-mouth rehabilitation. She has trained at prestigious institutions in India and abroad, bringing world-class expertise to every patient interaction.",
        education: [
            "MDS Prosthodontics — AIIMS Delhi",
            "BDS — Maulana Azad Institute of Dental Sciences",
            "Advanced Implantology — ITI Germany",
            "Digital Smile Design — DSD Residency, Spain",
        ],
        expertise: [
            "Dental Implants",
            "Cosmetic Dentistry",
            "Full Mouth Rehabilitation",
            "Porcelain Veneers",
            "Digital Smile Design",
        ],
        achievements: [
            "Best Prosthodontist Award — IDA 2022",
            "Published 12+ papers in peer-reviewed journals",
            "Speaker at 30+ dental conferences",
            "Fellow of the Academy of Prosthodontics",
        ],
        availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    },
    {
        slug: "dr-rajesh-kumar",
        name: "Dr. Rajesh Kumar",
        degree: "BDS, MDS (Orthodontics)",
        specialization: "Orthodontics & Aligners",
        department: "dental",
        experience: 14,
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop&crop=face",
        shortBio: "Expert orthodontist specializing in Invisalign and advanced aligner therapies.",
        fullBio:
            "Dr. Rajesh Kumar is our specialist orthodontist with 14 years of experience transforming smiles. He is a certified Invisalign provider and has successfully treated over 3,000 orthodontic cases. His expertise in digital treatment planning ensures precise, predictable results for patients of all ages.",
        education: [
            "MDS Orthodontics — KLE Dental College",
            "BDS — SDM College of Dental Sciences",
            "Invisalign Certification — Align Technology",
            "Advanced Orthodontics — Tweed Foundation, USA",
        ],
        expertise: [
            "Invisalign Clear Aligners",
            "Ceramic & Metal Braces",
            "Early Orthodontic Intervention",
            "Surgical Orthodontics",
            "Lingual Braces",
        ],
        achievements: [
            "Invisalign Diamond Provider",
            "3,000+ successful orthodontic cases",
            "Best Orthodontist — Dental Excellence Awards 2023",
            "Member, World Federation of Orthodontists",
        ],
        availableDays: ["Monday", "Tuesday", "Wednesday", "Friday", "Saturday"],
    },
    {
        slug: "dr-priya-menon",
        name: "Dr. Priya Menon",
        degree: "MBBS, MD (Dermatology)",
        specialization: "Medical & Cosmetic Dermatology",
        department: "dermatology",
        experience: 16,
        image: "/images/doctors/dr-priya-menon.png",
        shortBio: "Senior dermatologist with expertise in medical and cosmetic skin treatments.",
        fullBio:
            "Dr. Priya Menon is our senior dermatologist with 16 years of comprehensive experience in medical and cosmetic dermatology. She specializes in acne management, anti-aging treatments, and advanced laser therapies. Her patient-centric approach and deep expertise make her one of the most sought-after dermatologists in the region.",
        education: [
            "MD Dermatology — PGIMER Chandigarh",
            "MBBS — Lady Hardinge Medical College",
            "Fellowship in Cosmetic Dermatology — Singapore",
            "Laser Training — Cynosure Academy, USA",
        ],
        expertise: [
            "Acne & Acne Scar Treatment",
            "Anti-Aging & Botox",
            "Laser Treatments",
            "Chemical Peels",
            "PRP Therapy",
        ],
        achievements: [
            "Best Dermatologist — Health Excellence Awards 2023",
            "Published 20+ research papers",
            "Trainer for Botox & Fillers — Allergan",
            "Fellow, Indian Association of Dermatologists",
        ],
        availableDays: ["Monday", "Tuesday", "Thursday", "Friday", "Saturday"],
    },
    {
        slug: "dr-vikram-patel",
        name: "Dr. Vikram Patel",
        degree: "MBBS, DVD, DNB (Dermatology)",
        specialization: "Hair Restoration & Trichology",
        department: "dermatology",
        experience: 12,
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=500&fit=crop&crop=face",
        shortBio: "Specialist in hair restoration, PRP therapy, and trichological treatments.",
        fullBio:
            "Dr. Vikram Patel specializes in hair loss treatment and trichology with 12 years of dedicated experience. He is an expert in PRP therapy, mesotherapy, and advanced hair restoration techniques. His research-backed approach has helped thousands of patients regain their confidence with natural hair regrowth solutions.",
        education: [
            "DNB Dermatology — Apollo Hospital",
            "DVD — University of Mumbai",
            "MBBS — Grant Medical College",
            "Trichology Certification — IAT UK",
        ],
        expertise: [
            "Hair Loss Treatment",
            "PRP Therapy",
            "Scalp Mesotherapy",
            "Psoriasis & Eczema",
            "Skin Pigmentation",
        ],
        achievements: [
            "Trichology Research Award — 2022",
            "4,000+ hair restoration patients treated",
            "Published in Journal of Dermatological Science",
            "Member, International Society of Hair Restoration",
        ],
        availableDays: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    },
    {
        slug: "dr-neha-gupta",
        name: "Dr. Neha Gupta",
        degree: "BDS, MDS (Endodontics)",
        specialization: "Root Canal & Restorative Dentistry",
        department: "dental",
        experience: 10,
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=500&fit=crop&crop=face",
        shortBio: "Expert endodontist known for painless root canal treatments using modern technology.",
        fullBio:
            "Dr. Neha Gupta brings 10 years of specialized experience in endodontics and restorative dentistry. Known for her gentle, painless root canal treatments, she uses cutting-edge rotary endodontics and 3D imaging for precise, efficient procedures. Patients appreciate her calm demeanor and thorough approach.",
        education: [
            "MDS Endodontics — Manipal College of Dental Sciences",
            "BDS — Government Dental College",
            "Microscopic Endodontics — Zurich, Switzerland",
            "Advanced Restorative Dentistry — CEREC Training",
        ],
        expertise: [
            "Root Canal Treatment",
            "Re-Root Canal Therapy",
            "Post & Core Restorations",
            "Tooth-Colored Fillings",
            "Dental Crowns & Bridges",
        ],
        achievements: [
            "5,000+ root canals performed",
            "99.2% success rate in endodontics",
            "Best Young Endodontist — IEA 2021",
            "Regular speaker at CDE programs",
        ],
        availableDays: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday"],
    },
];

/** Get doctor by slug */
export function getDoctorBySlug(slug: string): Doctor | undefined {
    return doctors.find((d) => d.slug === slug);
}

/** Get doctors by department */
export function getDoctorsByDepartment(dept: "dental" | "dermatology"): Doctor[] {
    return doctors.filter((d) => d.department === dept || d.department === "both");
}
