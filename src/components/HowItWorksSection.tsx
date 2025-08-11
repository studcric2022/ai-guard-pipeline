import { Card, CardContent } from "@/components/ui/card";
import { Github, Activity, Brain, Bell } from "lucide-react";

const steps = [
  {
    icon: Github,
    title: "Connect your repository",
    description: "Sign in with GitHub and select repositories to monitor."
  },
  {
    icon: Activity,
    title: "Stream CI/CD logs",
    description: "Pull logs in real time from GitHub Actions, Jenkins, etc."
  },
  {
    icon: Brain,
    title: "AI-powered detection",
    description: "Ensemble + Transformer models analyze logs for anomalies."
  },
  {
    icon: Bell,
    title: "Get alerts",
    description: "Receive Slack/email alerts and view results in the dashboard."
  }
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">How It Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started in minutes with our simple 4-step process
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="gradient-card hover:scale-105 transition-transform duration-300 float">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;