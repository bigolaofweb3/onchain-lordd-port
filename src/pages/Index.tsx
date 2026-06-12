import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import About from "@/components/About";
import Services from "@/components/Services";
import OnchainIntelligence from "@/components/OnchainIntelligence";
import AIWeb3 from "@/components/AIWeb3";
import DegenThesis from "@/components/DegenThesis";
import USP from "@/components/USP";
import Portfolio from "@/components/Portfolio";
import RecentWork from "@/components/RecentWork";
import Speaking from "@/components/Speaking";
import Chains from "@/components/Chains";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Philosophy />
      <About />
      <Services />
      <OnchainIntelligence />
      <AIWeb3 />
      <DegenThesis />
      <USP />
      <Portfolio />
      <RecentWork />
      <Speaking />
      <Chains />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
