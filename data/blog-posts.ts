/** =============================================
 *  BLOG POSTS DATA — Article previews
 *  ============================================= */

export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    category: "Dental Care" | "Skin Care" | "Wellness" | "News";
    image: string;
    author: string;
    authorImage: string;
    date: string;
    readTime: string;
    tags: string[];
}

export const blogPosts: BlogPost[] = [
    {
        slug: "ultimate-guide-to-teeth-whitening",
        title: "The Ultimate Guide to Professional Teeth Whitening in 2025",
        excerpt: "Everything you need to know about professional teeth whitening — from procedures and costs to maintenance tips for a lasting bright smile.",
        content: `Professional teeth whitening has become one of the most popular cosmetic dental procedures worldwide. Unlike over-the-counter products, professional whitening delivers dramatic results in a single session...

## Why Choose Professional Whitening?

Professional teeth whitening offers several advantages over DIY solutions:
- **Medical-grade whitening agents** that are stronger and more effective
- **Customized treatment** based on your tooth shade and sensitivity
- **Faster results** — up to 8 shades whiter in one session
- **Supervised procedure** for safety and optimal results

## The Procedure

The in-office whitening procedure typically takes 45-60 minutes:
1. Your dentist applies a protective barrier to your gums
2. A professional-grade whitening gel is applied to your teeth
3. An LED or laser light activates the gel for enhanced results
4. The gel is removed and results are assessed

## How to Maintain Your Results

After your whitening session, follow these tips:
- Avoid dark-colored foods and drinks for 48 hours
- Use a whitening toothpaste for maintenance
- Rinse your mouth after consuming staining beverages
- Schedule touch-up sessions every 6-12 months

## Cost of Teeth Whitening in India

Professional teeth whitening in India typically ranges from ₹5,000 to ₹20,000, depending on the technique used and the number of sessions needed.`,
        category: "Dental Care",
        image: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&h=500&fit=crop",
        author: "Dr. Ananya Sharma",
        authorImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face",
        date: "2025-02-15",
        readTime: "5 min read",
        tags: ["teeth whitening", "cosmetic dentistry", "dental care"],
    },
    {
        slug: "morning-skincare-routine-dermatologist-approved",
        title: "A Dermatologist-Approved Morning Skincare Routine",
        excerpt: "Start your day with the perfect skincare routine recommended by our dermatologists. Simple, effective, and suitable for all skin types.",
        content: `A good morning skincare routine sets the tone for healthy, glowing skin throughout the day. Our dermatologists have put together a simple yet effective routine...

## The 5-Step Morning Routine

### Step 1: Gentle Cleanser
Start with a mild, pH-balanced cleanser suited to your skin type. Avoid harsh soaps that strip natural oils.

### Step 2: Toner or Essence
Apply a hydrating toner to balance your skin's pH and prep it for subsequent products.

### Step 3: Vitamin C Serum
A good vitamin C serum provides antioxidant protection and brightens your complexion. Apply on damp skin for better absorption.

### Step 4: Moisturizer
Even oily skin needs moisturizing! Choose a lightweight, non-comedogenic formula.

### Step 5: Sunscreen (SPF 50+)
The most important step — apply broad-spectrum SPF 50+ sunscreen generously. Reapply every 2-3 hours.

## Common Mistakes to Avoid
- Skipping sunscreen on cloudy days
- Using too many active ingredients at once
- Not giving products time to absorb
- Over-exfoliating your skin`,
        category: "Skin Care",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=500&fit=crop",
        author: "Dr. Priya Menon",
        authorImage: "https://images.unsplash.com/photo-1594824476967-48c8b964e614?w=100&h=100&fit=crop&crop=face",
        date: "2025-02-28",
        readTime: "4 min read",
        tags: ["skincare", "morning routine", "dermatology"],
    },
    {
        slug: "dental-implants-vs-bridges-complete-comparison",
        title: "Dental Implants vs. Bridges: Which Is Right for You?",
        excerpt: "A comprehensive comparison of dental implants and bridges to help you make an informed decision about replacing missing teeth.",
        content: `Missing teeth affect more than just your smile — they impact chewing, speech, and jawbone health. Two popular replacement options are dental implants and bridges...

## Dental Implants

A dental implant is a titanium screw surgically placed into your jawbone, topped with a ceramic crown.

**Pros:**
- Looks and feels like a natural tooth
- Preserves jawbone and prevents bone loss
- Can last a lifetime with proper care
- Doesn't affect adjacent teeth

**Cons:**
- Higher initial cost
- Requires surgery
- Longer treatment timeline (3-6 months)

## Dental Bridges

A bridge uses adjacent teeth as anchors to hold an artificial tooth in place.

**Pros:**
- Faster procedure (2-3 weeks)
- Lower initial cost
- No surgery required

**Cons:**
- Requires filing down healthy adjacent teeth
- Doesn't prevent bone loss
- May need replacement every 7-10 years

## Our Recommendation

For most patients, dental implants are the superior long-term investment. However, bridges can be an excellent option when implants aren't feasible.`,
        category: "Dental Care",
        image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&h=500&fit=crop",
        author: "Dr. Ananya Sharma",
        authorImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face",
        date: "2025-01-20",
        readTime: "6 min read",
        tags: ["dental implants", "bridges", "tooth replacement"],
    },
    {
        slug: "understanding-acne-causes-treatments",
        title: "Understanding Acne: Causes, Types, and Modern Treatments",
        excerpt: "Learn about the root causes of acne and discover the latest treatment breakthroughs that can give you clear, beautiful skin.",
        content: `Acne affects millions of people worldwide and can significantly impact self-confidence. Understanding its causes is the first step to effective treatment...

## What Causes Acne?

Acne develops when hair follicles become clogged with oil and dead skin cells. Contributing factors include:
- **Hormonal changes** — especially during puberty, menstruation, or polycystic ovary syndrome
- **Excess oil production** — overactive sebaceous glands
- **Bacteria** — Propionibacterium acnes (P. acnes)
- **Diet** — high glycemic foods and dairy may worsen acne
- **Stress** — increases cortisol and sebum production

## Types of Acne

1. **Comedonal** — blackheads and whiteheads
2. **Inflammatory** — papules and pustules
3. **Cystic** — deep, painful nodules and cysts
4. **Hormonal** — typically along the jawline and chin

## Modern Treatment Options

### Medical Treatments
- Topical retinoids
- Salicylic acid and benzoyl peroxide
- Oral antibiotics for moderate-severe cases
- Hormonal therapy for women

### Advanced Clinical Treatments
- Chemical peels
- Laser and light therapy
- Microneedling with PRP
- Intralesional steroid injections

The key is getting a personalized treatment plan from a dermatologist rather than relying on over-the-counter products alone.`,
        category: "Skin Care",
        image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&h=500&fit=crop",
        author: "Dr. Priya Menon",
        authorImage: "https://images.unsplash.com/photo-1594824476967-48c8b964e614?w=100&h=100&fit=crop&crop=face",
        date: "2025-03-01",
        readTime: "7 min read",
        tags: ["acne", "skin care", "dermatology"],
    },
];

/** Get blog post by slug */
export function getBlogPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((p) => p.slug === slug);
}
