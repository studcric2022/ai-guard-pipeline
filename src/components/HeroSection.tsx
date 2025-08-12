import { Button } from "@/components/ui/button";
import GitHubIcon from '@mui/icons-material/GitHub';
import { useNavigate } from "react-router-dom";
import heroBackground from "@/assets/hero-background.jpg";

interface HeroSectionProps {
  onSignIn?: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onSignIn }) => {
  const navigate = useNavigate();

  const handleGitHubLogin = () => {
    if (onSignIn) {
      onSignIn();
      // Redirect to dashboard after successful sign-in
      navigate('/dashboard');
    } else {
      // Fallback for when onSignIn is not provided
      console.log("Redirecting to GitHub OAuth...");
      alert("GitHub OAuth integration would be implemented here with backend support");
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-background/80" />
      
      {/* Spotlight Effect */}
      <div className="absolute inset-0 spotlight-bg opacity-60" />
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="gradient-text">Real-Time AI Security</span>
          <br />
          <span className="text-foreground">for Your CI/CD Pipelines</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          Detect threats in your DevOps workflows before they cause damage — 
          <span className="text-primary font-semibold"> fast, accurate, and adaptive.</span>
        </p>
        
        <Button 
          onClick={handleGitHubLogin}
          className="btn-hero text-white group bg-linear-gradient(45deg, #0AB6BC, #045C43)"
          size="lg"
          style={{
            fontSize: '1.25rem',
            fontWeight: 600,
            padding: '10px 20px',
            borderRadius: '20px',
          }}
        >
          <GitHubIcon className="mr-3 h-8 w-10 group-hover:rotate-12 transition-transform text-white" fontSize="large"/>
          Sign in with GitHub
        </Button>
        
        {/* Floating Elements */}
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-primary rounded-full pulse-flow" />
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-accent rounded-full pulse-flow animation-delay-1000" />
        <div className="absolute bottom-1/4 left-1/3 w-4 h-4 bg-secondary rounded-full pulse-flow animation-delay-2000" />
      </div>
    </section>
  );
};

export default HeroSection;