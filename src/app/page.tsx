import HeroSection from "@/components/home/HeroSection";
import TrustSection from "@/components/home/TrustSection";
import ProductCategories from "@/components/home/ProductCategories";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ExportProcess from "@/components/home/ExportProcess";
import ExportCapability from "@/components/home/ExportCapability";
import StatisticsSection from "@/components/home/StatisticsSection";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ProductCategories />
      <WhyChooseUs />
      <ExportProcess />
      <ExportCapability />
      <StatisticsSection />
      <ContactCTA />
    </>
  );
}
