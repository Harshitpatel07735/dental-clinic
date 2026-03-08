import { Metadata } from "next";
import { SectionWrapper, SectionHeading } from "@/components/shared/SectionComponents";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Privacy Policy for DentGlow Clinic.",
};

export default function PrivacyPolicyPage() {
    return (
        <div className="pt-20">
            <SectionWrapper>
                <SectionHeading title="Privacy Policy" center={false} />
                <div className="prose prose-slate max-w-none text-gray-500">
                    <p className="mb-4">Last Updated: March 06, 2025</p>
                    <h2 className="text-accent font-bold text-xl mt-8 mb-4">1. Information We Collect</h2>
                    <p>We collect information you provide directly to us when you book an appointment, sign up for our newsletter, or contact us. This may include your name, email, phone number, age, and health concerns.</p>

                    <h2 className="text-accent font-bold text-xl mt-8 mb-4">2. How We Use Your Information</h2>
                    <p>We use your information to schedule appointments, send confirmations, respond to inquiries, and send periodic newsletters (if subscribed).</p>

                    <h2 className="text-accent font-bold text-xl mt-8 mb-4">3. Data Security</h2>
                    <p>We implement hospital-grade security measures to protect your physical and digital medical records. Your personal data is never shared with third parties for marketing purposes.</p>

                    <h2 className="text-accent font-bold text-xl mt-8 mb-4">4. Your Rights</h2>
                    <p>You have the right to access, correct, or request deletion of your personal data at any time. Contact us for any privacy-related concerns.</p>
                </div>
            </SectionWrapper>
        </div>
    );
}
