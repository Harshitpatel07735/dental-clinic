import Hero from "@/components/home/Hero";
import ServicesOverview from "@/components/home/ServicesOverview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import DoctorsPreview from "@/components/home/DoctorsPreview";
import Testimonials from "@/components/home/Testimonials";
import SpecialOffers from "@/components/home/SpecialOffers";
import BlogPreview from "@/components/home/BlogPreview";
import AppointmentCTA from "@/components/home/AppointmentCTA";
import LocationSection from "@/components/home/LocationSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WhyChooseUs />
      <SpecialOffers />
      <DoctorsPreview />
      <Testimonials />
      <BlogPreview />
      <AppointmentCTA />
      <LocationSection />
    </>
  );
}
