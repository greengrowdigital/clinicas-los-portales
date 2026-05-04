import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import ServicesGrid from "@/components/ServicesGrid";
import FeatureSplit from "@/components/FeatureSplit";
import SucursalLocator from "@/components/SucursalLocator";
import DoctorsSection from "@/components/DoctorsSection";
import PromosSection from "@/components/PromosSection";
import WhyUs from "@/components/WhyUs";
import InsuranceVerifier from "@/components/InsuranceVerifier";
import InsurancePartners from "@/components/InsurancePartners";
import Testimonials from "@/components/Testimonials";
import BlogPreview from "@/components/BlogPreview";
import Newsletter from "@/components/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesGrid />
      <FeatureSplit />
      <SucursalLocator />
      <DoctorsSection />
      <PromosSection />
      <WhyUs />
      <InsuranceVerifier />
      <InsurancePartners />
      <Testimonials />
      <BlogPreview />
      <Newsletter />
    </>
  );
}
