import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ThesisSection from "@/components/ThesisSection";
import ArgumentsSection from "@/components/ArgumentsSection";
import ImpactSection from "@/components/ImpactSection";
import ReiterationSection from "@/components/ReiterationSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <ThesisSection />
        <ArgumentsSection />
        <ImpactSection />
        <ReiterationSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
