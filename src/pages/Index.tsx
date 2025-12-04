import HeroSection from "@/components/HeroSection";
import GameTeaser from "@/components/GameTeaser";
import Roadmap from "@/components/Roadmap";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <GameTeaser />
      <Roadmap />
      <Footer />
    </main>
  );
};

export default Index;
