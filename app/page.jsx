import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import TrustSection from "@/components/landing/TrustSection";
import MetricsSection from "@/components/landing/MetricsSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HowItWorks from "@/components/landing/HowItWorks";
import WorkspacePreview from "@/components/landing/WorkspacePreview";
import TechStack from "@/components/landing/TechStack";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import SignIn from "./sign-in/page";
import SignUp from "./sign-up/page";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0A0A0A] text-slate-900 dark:text-slate-50 font-sans selection:bg-blue-500/30 transition-colors duration-300">
      <Navbar />
      <main className="flex flex-col items-center overflow-hidden">
        <HeroSection />
        <TrustSection />
        <MetricsSection />
        <FeaturesSection />
        <HowItWorks />
        <WorkspacePreview />
        <TechStack />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}