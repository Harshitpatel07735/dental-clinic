/** =============================================
 *  SERVICES DATA — All dental & dermatology services
 *  ============================================= */

export interface ServiceFAQ {
    question: string;
    answer: string;
}

export interface ProcedureStep {
    title: string;
    description: string;
}

export interface Service {
    slug: string;
    title: string;
    category: "dental" | "dermatology";
    shortDescription: string;
    fullDescription: string;
    icon: string;
    image: string;
    duration: string;
    priceRange: string;
    benefits: string[];
    procedureSteps: ProcedureStep[];
    faqs: ServiceFAQ[];
    relatedSlugs: string[];
}

/* ─────────────  DENTAL SERVICES  ───────────── */

export const dentalServices: Service[] = [
    {
        slug: "general-dentistry",
        title: "General Dentistry",
        category: "dental",
        shortDescription: "Comprehensive cleanings, fillings, and checkups for lasting oral health.",
        fullDescription:
            "Our general dentistry services are the foundation of great oral health. From routine cleanings and exams to cavity fillings and preventive care, we ensure your teeth and gums stay healthy for life. Using the latest digital X-rays and intraoral cameras, we catch issues early and provide gentle, thorough care.",
        icon: "Stethoscope",
        image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=600&fit=crop",
        duration: "30–60 minutes",
        priceRange: "₹500 – ₹3,000",
        benefits: [
            "Early detection of dental problems",
            "Professional plaque & tartar removal",
            "Personalized oral hygiene guidance",
            "Digital X-rays with minimal radiation",
            "Fluoride treatments for stronger teeth",
        ],
        procedureSteps: [
            { title: "Initial Examination", description: "Thorough assessment of teeth, gums, and oral tissue" },
            { title: "Digital X-Rays", description: "High-resolution imaging to detect hidden issues" },
            { title: "Professional Cleaning", description: "Removal of plaque, tartar, and stains" },
            { title: "Treatment Plan", description: "Personalized plan based on findings" },
        ],
        faqs: [
            { question: "How often should I visit the dentist?", answer: "We recommend a dental checkup every 6 months for optimal oral health." },
            { question: "Does dental cleaning hurt?", answer: "Professional cleaning is typically pain-free. We use gentle techniques and can provide numbing if needed." },
            { question: "What if I have dental anxiety?", answer: "We offer a calming environment, gentle care, and sedation options for anxious patients." },
        ],
        relatedSlugs: ["cosmetic-dentistry", "teeth-whitening", "pediatric-dentistry"],
    },
    {
        slug: "cosmetic-dentistry",
        title: "Cosmetic Dentistry",
        category: "dental",
        shortDescription: "Veneers, bonding, and smile makeovers to transform your smile.",
        fullDescription:
            "Transform your smile with our cosmetic dentistry services. From porcelain veneers and dental bonding to complete smile makeovers, we combine artistry with advanced technology to create beautiful, natural-looking results that boost your confidence.",
        icon: "Sparkles",
        image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&h=600&fit=crop",
        duration: "1–3 hours",
        priceRange: "₹5,000 – ₹50,000",
        benefits: [
            "Natural-looking porcelain veneers",
            "Tooth-colored composite bonding",
            "Digital smile design preview",
            "Minimally invasive procedures",
            "Long-lasting beautiful results",
        ],
        procedureSteps: [
            { title: "Smile Assessment", description: "Digital photos and analysis of your current smile" },
            { title: "Digital Design", description: "Preview your new smile with digital mockups" },
            { title: "Preparation", description: "Minimal tooth preparation for veneers or bonding" },
            { title: "Final Placement", description: "Precision bonding for a perfect, lasting smile" },
        ],
        faqs: [
            { question: "How long do veneers last?", answer: "With proper care, porcelain veneers can last 10-15 years or more." },
            { question: "Is cosmetic dentistry painful?", answer: "Most procedures are minimally invasive and performed with local anesthesia for comfort." },
            { question: "Can I preview my new smile?", answer: "Yes! We use digital smile design to show you your expected results before treatment." },
        ],
        relatedSlugs: ["teeth-whitening", "orthodontics", "general-dentistry"],
    },
    {
        slug: "orthodontics",
        title: "Orthodontics",
        category: "dental",
        shortDescription: "Braces, Invisalign, and aligners for perfectly aligned teeth.",
        fullDescription:
            "Achieve perfectly aligned teeth with our orthodontic treatments. Whether you prefer traditional braces, ceramic braces, or clear Invisalign aligners, our orthodontists create customized treatment plans for children, teens, and adults.",
        icon: "AlignCenter",
        image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=600&fit=crop",
        duration: "12–24 months treatment",
        priceRange: "₹30,000 – ₹2,00,000",
        benefits: [
            "Clear Invisalign aligners available",
            "Ceramic & metal braces options",
            "3D digital treatment planning",
            "Comfortable & efficient alignment",
            "Suitable for all ages",
        ],
        procedureSteps: [
            { title: "Consultation", description: "3D scan and assessment of alignment issues" },
            { title: "Treatment Planning", description: "Customized plan with predicted timeline" },
            { title: "Appliance Fitting", description: "Precise placement of braces or aligners" },
            { title: "Regular Adjustments", description: "Monthly visits to track progress" },
        ],
        faqs: [
            { question: "Is Invisalign as effective as braces?", answer: "Invisalign is very effective for most cases and offers the advantage of being nearly invisible." },
            { question: "How long does orthodontic treatment take?", answer: "Treatment typically takes 12-24 months depending on the complexity of your case." },
            { question: "Can adults get braces?", answer: "Absolutely! We treat patients of all ages with great results." },
        ],
        relatedSlugs: ["cosmetic-dentistry", "general-dentistry", "pediatric-dentistry"],
    },
    {
        slug: "dental-implants",
        title: "Dental Implants & Prosthetics",
        category: "dental",
        shortDescription: "Permanent tooth replacement with natural-looking dental implants.",
        fullDescription:
            "Replace missing teeth with our premium dental implants. Using titanium implants and advanced guided surgery, we provide permanent, natural-looking tooth replacements that function and feel like your own teeth. We also offer dentures and bridges.",
        icon: "Puzzle",
        image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&h=600&fit=crop",
        duration: "3–6 months (full process)",
        priceRange: "₹25,000 – ₹1,50,000",
        benefits: [
            "Permanent tooth replacement",
            "Looks and feels like natural teeth",
            "Preserves jawbone structure",
            "Computer-guided surgical placement",
            "95%+ success rate",
        ],
        procedureSteps: [
            { title: "Assessment", description: "3D CBCT scan and implant planning" },
            { title: "Implant Placement", description: "Surgical placement of titanium implant" },
            { title: "Healing Period", description: "3-4 months for bone integration" },
            { title: "Crown Placement", description: "Custom ceramic crown fitted to implant" },
        ],
        faqs: [
            { question: "Are dental implants painful?", answer: "The procedure is performed under anesthesia. Most patients report minimal discomfort." },
            { question: "How long do implants last?", answer: "With proper care, dental implants can last a lifetime." },
            { question: "Am I a candidate for implants?", answer: "Most adults with adequate bone density are good candidates. We'll evaluate during consultation." },
        ],
        relatedSlugs: ["general-dentistry", "oral-surgery", "cosmetic-dentistry"],
    },
    {
        slug: "root-canal-treatment",
        title: "Root Canal Treatment",
        category: "dental",
        shortDescription: "Painless root canal therapy to save infected teeth.",
        fullDescription:
            "Save your natural tooth with our advanced root canal treatment. Using rotary endodontics and electronic apex locators, we perform painless root canal procedures that eliminate infection and preserve your tooth for years to come.",
        icon: "HeartPulse",
        image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=600&fit=crop",
        duration: "60–90 minutes",
        priceRange: "₹3,000 – ₹15,000",
        benefits: [
            "Painless procedure with modern anesthesia",
            "Saves your natural tooth",
            "Rotary endodontic technology",
            "Single-visit treatment available",
            "High success rate (95%+)",
        ],
        procedureSteps: [
            { title: "Diagnosis", description: "X-ray and vitality testing of the tooth" },
            { title: "Anesthesia", description: "Complete numbing for a pain-free procedure" },
            { title: "Canal Cleaning", description: "Removal of infected pulp tissue" },
            { title: "Filling & Crown", description: "Sealing the canals and restoring the tooth" },
        ],
        faqs: [
            { question: "Is root canal treatment painful?", answer: "Modern root canal treatment is virtually painless thanks to advanced anesthesia techniques." },
            { question: "How many visits does it require?", answer: "Most root canals can be completed in a single visit, though some may need 2 visits." },
            { question: "What happens after a root canal?", answer: "The tooth is sealed and usually needs a crown for long-term protection." },
        ],
        relatedSlugs: ["general-dentistry", "dental-implants", "oral-surgery"],
    },
    {
        slug: "teeth-whitening",
        title: "Teeth Whitening",
        category: "dental",
        shortDescription: "Professional whitening for a brighter, more confident smile.",
        fullDescription:
            "Achieve a dazzling white smile with our professional teeth whitening treatments. Choose from in-office laser whitening for instant results or take-home kits for gradual brightening. Our treatments are safe, effective, and long-lasting.",
        icon: "Sun",
        image: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&h=600&fit=crop",
        duration: "45–60 minutes",
        priceRange: "₹5,000 – ₹20,000",
        benefits: [
            "Up to 8 shades whiter",
            "In-office & take-home options",
            "Safe for tooth enamel",
            "Instant visible results",
            "Long-lasting brightness",
        ],
        procedureSteps: [
            { title: "Shade Assessment", description: "Determine current shade and target whiteness" },
            { title: "Teeth Preparation", description: "Professional cleaning and gum protection" },
            { title: "Whitening Application", description: "Medical-grade whitening gel activated by LED light" },
            { title: "Results Review", description: "Compare results and aftercare instructions" },
        ],
        faqs: [
            { question: "How white can my teeth get?", answer: "Professional whitening can brighten teeth up to 8 shades, depending on the starting shade." },
            { question: "Does whitening damage enamel?", answer: "No, professional whitening is safe and does not damage tooth enamel when done correctly." },
            { question: "How long do results last?", answer: "Results typically last 6-12 months with proper maintenance." },
        ],
        relatedSlugs: ["cosmetic-dentistry", "general-dentistry", "orthodontics"],
    },
    {
        slug: "pediatric-dentistry",
        title: "Pediatric Dentistry",
        category: "dental",
        shortDescription: "Gentle, fun dental care designed specifically for children.",
        fullDescription:
            "We make dental visits fun and stress-free for kids! Our pediatric dentistry services include checkups, fluoride treatments, sealants, and cavity prevention in a child-friendly environment with gentle, patient care.",
        icon: "Baby",
        image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop",
        duration: "30–45 minutes",
        priceRange: "₹500 – ₹5,000",
        benefits: [
            "Child-friendly environment",
            "Gentle & patient approach",
            "Preventive sealants & fluoride",
            "Early orthodontic screening",
            "Fun & educational experience",
        ],
        procedureSteps: [
            { title: "Warm Welcome", description: "Fun introduction to make kids comfortable" },
            { title: "Gentle Examination", description: "Thorough check of teeth and gums" },
            { title: "Preventive Care", description: "Cleaning, fluoride, and sealants as needed" },
            { title: "Parent Guidance", description: "Tips for maintaining your child's oral health" },
        ],
        faqs: [
            { question: "When should my child first visit the dentist?", answer: "We recommend a first visit by age 1 or when the first tooth appears." },
            { question: "How do you handle anxious children?", answer: "Our team is specially trained to make children comfortable with a gentle, playful approach." },
            { question: "Are dental sealants necessary?", answer: "Sealants protect molars from cavities and are highly recommended for children." },
        ],
        relatedSlugs: ["general-dentistry", "orthodontics", "teeth-whitening"],
    },
    {
        slug: "oral-surgery",
        title: "Oral Surgery & Wisdom Teeth",
        category: "dental",
        shortDescription: "Expert surgical procedures including wisdom teeth extraction.",
        fullDescription:
            "Our oral surgery services cover wisdom teeth extraction, surgical tooth removal, bone grafting, and jaw surgery. With advanced surgical techniques and sedation options, we ensure safe, comfortable procedures with faster recovery.",
        icon: "Scissors",
        image: "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?w=800&h=600&fit=crop",
        duration: "30–90 minutes",
        priceRange: "₹3,000 – ₹25,000",
        benefits: [
            "Minimally invasive techniques",
            "Sedation options available",
            "Advanced surgical technology",
            "Fast recovery protocols",
            "Expert oral surgeons",
        ],
        procedureSteps: [
            { title: "Pre-Surgical Assessment", description: "3D imaging and surgical planning" },
            { title: "Anesthesia", description: "Local or sedation anesthesia for comfort" },
            { title: "Surgical Procedure", description: "Minimally invasive extraction or surgery" },
            { title: "Recovery Care", description: "Post-operative instructions and follow-up" },
        ],
        faqs: [
            { question: "Is wisdom tooth extraction painful?", answer: "The procedure is done under anesthesia so you won't feel pain. Post-op discomfort is manageable with medication." },
            { question: "How long is the recovery?", answer: "Most patients recover within 3-7 days, with full healing in 2-4 weeks." },
            { question: "Do all wisdom teeth need removal?", answer: "Not always. We evaluate each case and only recommend extraction when necessary." },
        ],
        relatedSlugs: ["dental-implants", "root-canal-treatment", "general-dentistry"],
    },
];

/* ─────────────  DERMATOLOGY SERVICES  ───────────── */

export const dermatologyServices: Service[] = [
    {
        slug: "acne-treatment",
        title: "Acne & Acne Scar Treatment",
        category: "dermatology",
        shortDescription: "Advanced acne management and scar reduction for clear skin.",
        fullDescription:
            "Get clear, confident skin with our comprehensive acne treatment programs. We combine medical-grade treatments, laser therapy, and chemical peels to treat active acne and reduce scars. Our dermatologists create customized plans for every skin type.",
        icon: "Droplets",
        image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&h=600&fit=crop",
        duration: "30–60 minutes per session",
        priceRange: "₹2,000 – ₹15,000",
        benefits: [
            "Personalized acne treatment plans",
            "Laser & light therapy options",
            "Chemical peel treatments",
            "Scar reduction technology",
            "Ongoing skin maintenance guidance",
        ],
        procedureSteps: [
            { title: "Skin Analysis", description: "Detailed assessment of acne type and severity" },
            { title: "Treatment Plan", description: "Customized plan combining treatments" },
            { title: "Active Treatment", description: "In-clinic procedures & prescribed medications" },
            { title: "Maintenance", description: "Follow-up care and prevention strategy" },
        ],
        faqs: [
            { question: "How long does acne treatment take?", answer: "Most patients see significant improvement within 6-12 weeks of consistent treatment." },
            { question: "Can acne scars be completely removed?", answer: "Significant improvement is possible with laser and microneedling, though results vary by scar type." },
            { question: "Is treatment suitable for all skin types?", answer: "Yes, we customize our approach for every skin type and tone." },
        ],
        relatedSlugs: ["chemical-peels", "pigmentation-treatment", "prp-therapy"],
    },
    {
        slug: "anti-aging",
        title: "Anti-Aging & Wrinkle Treatment",
        category: "dermatology",
        shortDescription: "Botox, fillers, and advanced treatments to turn back the clock.",
        fullDescription:
            "Rejuvenate your skin with our anti-aging treatments including Botox, dermal fillers, thread lifts, and skin tightening therapies. Our expert dermatologists deliver natural-looking results that help you look refreshed and youthful.",
        icon: "Clock",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=600&fit=crop",
        duration: "30–60 minutes",
        priceRange: "₹8,000 – ₹50,000",
        benefits: [
            "Natural-looking rejuvenation",
            "FDA-approved Botox & fillers",
            "Non-surgical face lift options",
            "Minimal downtime",
            "Results last 6-18 months",
        ],
        procedureSteps: [
            { title: "Facial Assessment", description: "Analysis of aging concerns and goals" },
            { title: "Treatment Selection", description: "Choosing the right combination of treatments" },
            { title: "Precision Treatment", description: "Expert injection or device-based treatment" },
            { title: "Follow-Up", description: "Review results and maintenance schedule" },
        ],
        faqs: [
            { question: "Is Botox safe?", answer: "Botox is FDA-approved and has been safely used for cosmetic purposes for over 20 years." },
            { question: "When will I see results?", answer: "Botox results appear in 3-7 days; filler results are immediate." },
            { question: "How often do I need treatment?", answer: "Botox typically lasts 3-4 months; fillers last 6-18 months depending on the product." },
        ],
        relatedSlugs: ["chemical-peels", "prp-therapy", "pigmentation-treatment"],
    },
    {
        slug: "laser-hair-removal",
        title: "Laser Hair Removal",
        category: "dermatology",
        shortDescription: "Permanent hair reduction with advanced laser technology.",
        fullDescription:
            "Say goodbye to unwanted hair with our state-of-the-art laser hair removal. Using the latest diode and Nd:YAG lasers, we provide safe, effective treatment for all skin types with long-lasting results.",
        icon: "Zap",
        image: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=800&h=600&fit=crop",
        duration: "15–60 minutes per session",
        priceRange: "₹2,000 – ₹15,000 per session",
        benefits: [
            "Up to 90% permanent hair reduction",
            "Safe for all skin types",
            "FDA-approved laser technology",
            "Minimal discomfort with cooling",
            "Quick sessions, no downtime",
        ],
        procedureSteps: [
            { title: "Consultation", description: "Skin & hair assessment to determine suitability" },
            { title: "Patch Test", description: "Small area test to ensure safety" },
            { title: "Laser Session", description: "Targeted laser treatment with cooling" },
            { title: "Follow-Up Sessions", description: "6-8 sessions for optimal results" },
        ],
        faqs: [
            { question: "How many sessions are needed?", answer: "Most areas require 6-8 sessions for optimal results, spaced 4-6 weeks apart." },
            { question: "Is it painful?", answer: "Most patients describe it as a slight rubber band snap. We use cooling technology for comfort." },
            { question: "Can it be done on dark skin?", answer: "Yes! Our Nd:YAG lasers are safe and effective for all skin tones." },
        ],
        relatedSlugs: ["chemical-peels", "pigmentation-treatment", "anti-aging"],
    },
    {
        slug: "chemical-peels",
        title: "Chemical Peels & Microdermabrasion",
        category: "dermatology",
        shortDescription: "Skin resurfacing for a renewed, radiant complexion.",
        fullDescription:
            "Reveal fresh, glowing skin with our chemical peel and microdermabrasion treatments. From light glycolic peels to deeper TCA peels, we customize the intensity to address your specific skin concerns.",
        icon: "Layers",
        image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&h=600&fit=crop",
        duration: "30–45 minutes",
        priceRange: "₹2,000 – ₹10,000",
        benefits: [
            "Improved skin texture & tone",
            "Reduced fine lines & wrinkles",
            "Minimized pore size",
            "Faded dark spots & pigmentation",
            "Stimulated collagen production",
        ],
        procedureSteps: [
            { title: "Skin Assessment", description: "Evaluate skin type and concerns" },
            { title: "Preparation", description: "Cleanse and prep the skin" },
            { title: "Peel Application", description: "Apply customized chemical peel solution" },
            { title: "Neutralization", description: "Neutralize and apply soothing post-peel care" },
        ],
        faqs: [
            { question: "How much peeling should I expect?", answer: "Light peels may cause minimal flaking; deeper peels result in more noticeable peeling for 5-7 days." },
            { question: "How often can I get a peel?", answer: "Light peels can be done every 2-4 weeks; deeper peels are spaced 2-3 months apart." },
            { question: "Is there downtime?", answer: "Light peels have no downtime. Medium peels may need 3-5 days of recovery." },
        ],
        relatedSlugs: ["acne-treatment", "pigmentation-treatment", "anti-aging"],
    },
    {
        slug: "pigmentation-treatment",
        title: "Skin Pigmentation Treatment",
        category: "dermatology",
        shortDescription: "Targeted treatment for dark spots, melasma, and uneven skin tone.",
        fullDescription:
            "Restore even, radiant skin tone with our pigmentation treatments. We address melasma, sun spots, post-inflammatory hyperpigmentation, and dark circles using a combination of laser, peels, and medical-grade products.",
        icon: "Palette",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop",
        duration: "30–60 minutes",
        priceRange: "₹3,000 – ₹20,000",
        benefits: [
            "Even skin tone restoration",
            "Advanced laser technology",
            "Medical-grade lightening agents",
            "Customized treatment protocols",
            "Safe for all skin types",
        ],
        procedureSteps: [
            { title: "Pigment Analysis", description: "Wood's lamp examination to identify pigment depth" },
            { title: "Treatment Plan", description: "Combination therapy customized for you" },
            { title: "Active Treatment", description: "In-clinic procedures with home care" },
            { title: "Maintenance", description: "Follow-up plan to prevent recurrence" },
        ],
        faqs: [
            { question: "Can melasma be permanently cured?", answer: "Melasma can be significantly improved and managed, though it may need ongoing maintenance." },
            { question: "How long before I see results?", answer: "Visible improvement is usually seen within 4-8 weeks of treatment." },
            { question: "Will the pigmentation come back?", answer: "With proper sun protection and maintenance, recurrence is minimized." },
        ],
        relatedSlugs: ["chemical-peels", "acne-treatment", "prp-therapy"],
    },
    {
        slug: "prp-therapy",
        title: "PRP Therapy (Vampire Facial)",
        category: "dermatology",
        shortDescription: "Platelet-rich plasma therapy for skin rejuvenation and hair growth.",
        fullDescription:
            "Harness your body's natural healing power with PRP therapy. Using your own platelet-rich plasma, we stimulate collagen production for skin rejuvenation and promote natural hair growth for thinning hair.",
        icon: "Syringe",
        image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop",
        duration: "45–60 minutes",
        priceRange: "₹5,000 – ₹15,000",
        benefits: [
            "100% natural — uses your own blood",
            "Stimulates collagen production",
            "Reduces fine lines & wrinkles",
            "Promotes natural hair regrowth",
            "Minimal side effects",
        ],
        procedureSteps: [
            { title: "Blood Draw", description: "Small blood sample collected" },
            { title: "Centrifugation", description: "Blood processed to concentrate platelets" },
            { title: "PRP Application", description: "Injected or microneedled into target area" },
            { title: "Recovery", description: "Mild redness resolves within 24-48 hours" },
        ],
        faqs: [
            { question: "Is PRP safe?", answer: "Yes, PRP uses your own blood so there's virtually no risk of allergic reaction." },
            { question: "How many sessions do I need?", answer: "3-4 sessions spaced 4 weeks apart for optimal results, with maintenance every 6 months." },
            { question: "Does PRP work for hair loss?", answer: "PRP has shown promising results for androgenetic alopecia and general hair thinning." },
        ],
        relatedSlugs: ["anti-aging", "hair-loss-treatment", "chemical-peels"],
    },
    {
        slug: "mole-removal",
        title: "Mole & Wart Removal",
        category: "dermatology",
        shortDescription: "Safe, precise removal of moles, warts, and skin tags.",
        fullDescription:
            "Remove unwanted moles, warts, and skin tags safely and effectively. We use radiofrequency, laser, and minor surgical techniques for precise removal with minimal scarring. All removed tissue is sent for pathological examination.",
        icon: "CircleMinus",
        image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&h=600&fit=crop",
        duration: "15–30 minutes",
        priceRange: "₹1,000 – ₹5,000",
        benefits: [
            "Quick, in-office procedure",
            "Minimal scarring techniques",
            "Pathology examination included",
            "Multiple removal methods available",
            "Same-day treatment possible",
        ],
        procedureSteps: [
            { title: "Examination", description: "Dermatoscopy to evaluate the lesion" },
            { title: "Numbing", description: "Local anesthesia for comfortable removal" },
            { title: "Removal", description: "Precise removal using appropriate technique" },
            { title: "Aftercare", description: "Wound care instructions and follow-up" },
        ],
        faqs: [
            { question: "Will mole removal leave a scar?", answer: "Modern techniques minimize scarring. Some temporary marks may fade over weeks." },
            { question: "How do I know if a mole is cancerous?", answer: "We perform dermoscopy and send all removed tissue for pathological examination." },
            { question: "Can warts come back after removal?", answer: "There's a small chance of recurrence. We provide preventive guidance to minimize this." },
        ],
        relatedSlugs: ["acne-treatment", "pigmentation-treatment", "chemical-peels"],
    },
    {
        slug: "hair-loss-treatment",
        title: "Hair Fall / Hair Loss Treatment",
        category: "dermatology",
        shortDescription: "Comprehensive solutions for hair thinning and hair loss.",
        fullDescription:
            "Combat hair loss with our multi-faceted treatment approach. From PRP therapy and mesotherapy to medical management and low-level laser therapy, we address the root cause of your hair loss and promote natural regrowth.",
        icon: "Wind",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop",
        duration: "30–60 minutes per session",
        priceRange: "₹3,000 – ₹20,000",
        benefits: [
            "Identify root cause of hair loss",
            "PRP & mesotherapy treatments",
            "Low-level laser therapy",
            "Medical management options",
            "Customized hair regrowth plans",
        ],
        procedureSteps: [
            { title: "Hair Analysis", description: "Trichoscopy and blood tests to identify cause" },
            { title: "Diagnosis", description: "Determine type and stage of hair loss" },
            { title: "Treatment", description: "Combination therapy tailored to your needs" },
            { title: "Progress Tracking", description: "Regular monitoring and plan adjustments" },
        ],
        faqs: [
            { question: "What causes hair loss?", answer: "Common causes include genetics, stress, nutrition, hormonal changes, and medical conditions." },
            { question: "How soon will I see results?", answer: "Most patients notice improvement within 3-6 months of consistent treatment." },
            { question: "Is hair loss treatment permanent?", answer: "Results can be long-lasting with maintenance treatments and proper hair care." },
        ],
        relatedSlugs: ["prp-therapy", "acne-treatment", "mole-removal"],
    },
    {
        slug: "psoriasis-eczema",
        title: "Psoriasis & Eczema Management",
        category: "dermatology",
        shortDescription: "Expert management of chronic skin conditions for lasting relief.",
        fullDescription:
            "Live comfortably with our comprehensive psoriasis and eczema management programs. We combine phototherapy, topical treatments, biologics, and lifestyle guidance to control flare-ups and improve your quality of life.",
        icon: "Shield",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=600&fit=crop",
        duration: "30–45 minutes per session",
        priceRange: "₹2,000 – ₹15,000",
        benefits: [
            "Comprehensive disease management",
            "Phototherapy (UVB/PUVA) available",
            "Biologic therapy options",
            "Lifestyle & dietary guidance",
            "Ongoing flare-up prevention",
        ],
        procedureSteps: [
            { title: "Detailed Assessment", description: "Evaluate severity and affected areas" },
            { title: "Treatment Plan", description: "Customized medical and lifestyle plan" },
            { title: "Active Treatment", description: "Combination of therapies for control" },
            { title: "Long-Term Management", description: "Regular follow-ups and adjustments" },
        ],
        faqs: [
            { question: "Can psoriasis be cured?", answer: "While there's no cure, modern treatments can achieve long periods of clear or near-clear skin." },
            { question: "Is eczema contagious?", answer: "No, eczema is not contagious. It's related to immune system and genetic factors." },
            { question: "What triggers flare-ups?", answer: "Common triggers include stress, weather, certain foods, and irritants. We help identify your triggers." },
        ],
        relatedSlugs: ["acne-treatment", "pigmentation-treatment", "chemical-peels"],
    },
];

/** All services combined */
export const allServices = [...dentalServices, ...dermatologyServices];

/** Get service by slug */
export function getServiceBySlug(slug: string): Service | undefined {
    return allServices.find((s) => s.slug === slug);
}

/** Get services by category */
export function getServicesByCategory(category: "dental" | "dermatology"): Service[] {
    return allServices.filter((s) => s.category === category);
}
