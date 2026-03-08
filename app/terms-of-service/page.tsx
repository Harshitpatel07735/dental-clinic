import { Metadata } from "next";
import { SectionWrapper, SectionHeading } from "@/components/shared/SectionComponents";

export const metadata: Metadata = {
    title: "Terms of Service",
    description: "Terms of Service for DentGlow Clinic.",
};

export default function TermsOfServicePage() {
    return (
        <div className="pt-20">
            <SectionWrapper>
                <SectionHeading title="Terms of Service" center={false} />
                <div className="prose prose-slate max-w-none text-gray-500">
                    <p className="mb-4">Last Updated: March 06, 2025</p>
                    <h2 className="text-accent font-bold text-xl mt-8 mb-4">1. Appointment Booking</h2>
                    <p>Appointments booked through our website are subject to confirmation. We reserve the right to reschedule based on doctor availability.</p>

                    <h2 className="text-accent font-bold text-xl mt-8 mb-4">2. Cancellation Policy</h2>
                    <p>Please cancel or reschedule at least 4 hours in advance. Frequent no-shows may lead to a restriction on online booking.</p>

                    <h2 className="text-accent font-bold text-xl mt-8 mb-4">3. Medical Advice Disclaimer</h2>
                    <p>The content on this website is for informational purposes only and does not constitute medical advice. Always consult with a qualified doctor for diagnosis and treatment.</p>

                    <h2 className="text-accent font-bold text-xl mt-8 mb-4">4. Liability</h2>
                    <p>DentGlow Clinic is not liable for any technical failures or data loss resulting from the use of this website.</p>
                </div>
            </SectionWrapper>
        </div>
    );
}
