import { Button } from "@/components/ui/button";
import { Github, Mail, FileText, Shield, Book } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card/50 border-t border-border py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 gradient-text">AI Guard Pipeline</h3>
            <p className="text-muted-foreground mb-6">
              Real-time AI security for CI/CD pipelines. Built as part of AI-based Anomaly Detection Research Project.
            </p>
            <div className="flex gap-4">
              <Button variant="outline" size="sm" className="hover:bg-primary/10">
                <Github className="h-4 w-4 mr-2" />
                GitHub
              </Button>
              <Button variant="outline" size="sm" className="hover:bg-primary/10">
                <Mail className="h-4 w-4 mr-2" />
                Contact
              </Button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-3">
              <a href="#about" className="flex items-center text-muted-foreground hover:text-primary transition-colors">
                <FileText className="h-4 w-4 mr-2" />
                About
              </a>
              <a href="#docs" className="flex items-center text-muted-foreground hover:text-primary transition-colors">
                <Book className="h-4 w-4 mr-2" />
                Documentation
              </a>
              <a href="#privacy" className="flex items-center text-muted-foreground hover:text-primary transition-colors">
                <Shield className="h-4 w-4 mr-2" />
                Privacy Policy
              </a>
            </div>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <div className="text-muted-foreground">
                <strong>Email:</strong>
                <br />
                <a href="mailto:security@aiguard.dev" className="text-primary hover:underline">
                  security@aiguard.dev
                </a>
              </div>
              <div className="text-muted-foreground">
                <strong>Research Team:</strong>
                <br />
                AI Anomaly Detection Lab
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 AI Guard Pipeline. Built for advanced DevOps security.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#terms" className="hover:text-primary transition-colors">Terms</a>
            <a href="#privacy" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#security" className="hover:text-primary transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;