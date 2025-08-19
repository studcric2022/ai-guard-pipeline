import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import FeaturesSection from "@/components/FeaturesSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import DashboardSection from "@/components/DashboardSection";
import SecuritySection from "@/components/SecuritySection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/components/AuthProvider";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const { user, signInWithGitHub, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar 
        isAuthenticated={!!user}
        onSignIn={signInWithGitHub}
        onSignOut={signOut}
      />
      <HeroSection onSignIn={signInWithGitHub} />
      <HowItWorksSection />
      <FeaturesSection />
      <ArchitectureSection />
      <DashboardSection />
      <SecuritySection />
      <Footer />
    </div>
  );
};

export default Index;
