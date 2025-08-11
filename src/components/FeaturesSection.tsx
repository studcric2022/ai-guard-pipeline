import { Card, CardContent } from "@/components/ui/card";
import { Zap, Cloud, TrendingUp, BarChart3, Shield } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Real-Time Monitoring",
    description: "< 2 second latency",
    detail: "Lightning-fast detection with minimal delay"
  },
  {
    icon: Cloud,
    title: "Multi-Cloud Ready",
    description: "AWS, GCP, Azure",
    detail: "Deploy anywhere with seamless integration"
  },
  {
    icon: TrendingUp,
    title: "Adaptive Learning",
    description: "Reinforcement Learning",
    detail: "Continuously improves detection accuracy"
  },
  {
    icon: BarChart3,
    title: "Rich Visualization",
    description: "Grafana & ELK",
    detail: "Beautiful dashboards and comprehensive analytics"
  },
  {
    icon: Shield,
    title: "Low False Positives",
    description: "20% fewer than LSTM",
    detail: "Precise detection reduces alert fatigue"
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Advanced AI capabilities designed for modern DevOps environments
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="gradient-card hover:scale-105 transition-all duration-300 group cursor-pointer"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-primary font-semibold mb-3">{feature.description}</p>
                  <p className="text-muted-foreground text-sm">{feature.detail}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;