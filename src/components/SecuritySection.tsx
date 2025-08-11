import { Card, CardContent } from "@/components/ui/card";
import { Shield, Lock, Eye, FileText } from "lucide-react";

const securityFeatures = [
  {
    icon: Eye,
    title: "Limited GitHub Scopes",
    description: "Only read access to selected repositories & workflows"
  },
  {
    icon: Lock,
    title: "Encrypted Storage",
    description: "Logs stored securely with encryption at rest & in transit"
  },
  {
    icon: Shield,
    title: "No Code Modification",
    description: "We never modify your repositories or pipeline configurations"
  },
  {
    icon: FileText,
    title: "Compliance Ready",
    description: "SOC 2 compliant with comprehensive audit logs"
  }
];

const SecuritySection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Security & Privacy</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your data security is our top priority. We follow industry best practices to keep your information safe.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="gradient-card hover:scale-105 transition-transform duration-300">
                <CardContent className="p-8 flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <Card className="gradient-card border-primary/20">
          <CardContent className="p-8 text-center">
            <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-4">GitHub OAuth Permissions</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              By signing in, you grant permission to read CI/CD logs for analysis. 
              We never modify your repositories, access sensitive data, or make changes to your codebase.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <div className="bg-primary/10 border border-primary/20 rounded-lg px-4 py-2">
                <span className="text-sm font-medium">repo (read-only)</span>
              </div>
              <div className="bg-primary/10 border border-primary/20 rounded-lg px-4 py-2">
                <span className="text-sm font-medium">read:org</span>
              </div>
              <div className="bg-primary/10 border border-primary/20 rounded-lg px-4 py-2">
                <span className="text-sm font-medium">read:workflow</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SecuritySection;