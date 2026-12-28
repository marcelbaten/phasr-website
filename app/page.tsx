import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Features from "@/components/Features";
import Screens from "@/components/Screens";
import DisciplineTabs from "@/components/DisciplineTabs";
// Pricing and AICoachTeaser are temporarily hidden until the monetisation
// model is decided. The adaptive engine that was teased as AI Coach now
// ships free in v2.0, so the pricing comparison needs to be reframed before
// it is shown again.
// import Pricing from "@/components/Pricing";
// import AICoachTeaser from "@/components/AICoachTeaser";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <Screens />
      <DisciplineTabs />
      <FAQ />
      <Footer />
    </main>
  );
}
