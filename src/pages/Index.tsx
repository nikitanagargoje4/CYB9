import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StatsAndCertifications from "@/components/StatsAndCertifications";
import WhoWeAre from "@/components/WhoWeAre";
import InsightCards from "@/components/InsightCards";
import WhyChooseUs from "@/components/WhyChooseUs";
import TransformBusinessCTA from "@/components/TransformBusinessCTA";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <StatsAndCertifications />
      <WhoWeAre />
      <InsightCards />
      <WhyChooseUs />
      <TransformBusinessCTA />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
