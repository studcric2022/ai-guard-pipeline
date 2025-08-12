import architectureDiagram from "@/assets/architecture-diagram.jpg";
import image from './AI-Based Anomaly Detection Architecture (1).png';

const ArchitectureSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Technical Architecture</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Built with enterprise-grade scalability and performance in mind
          </p>
        </div>
        
        <div className="gradient-card rounded-2xl p-8 mb-12">
          <img 
            src={image} 
            alt="Technical Architecture Diagram showing CI/CD Tools → Kafka → Feature Extraction → AI Models → Alerts/Dashboards"
            className="w-full rounded-xl shadow-2xl"
          />
        </div>
        
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div className="space-y-2">
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto">
              <span className="text-primary font-bold">1</span>
            </div>
            <h4 className="font-semibold">CI/CD Tools</h4>
            <p className="text-sm text-muted-foreground">GitHub Actions, Jenkins, CircleCI</p>
          </div>
          <div className="space-y-2">
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto">
              <span className="text-primary font-bold">2</span>
            </div>
            <h4 className="font-semibold">Kafka Stream</h4>
            <p className="text-sm text-muted-foreground">Real-time log processing</p>
          </div>
          <div className="space-y-2">
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto">
              <span className="text-primary font-bold">3</span>
            </div>
            <h4 className="font-semibold">AI Models</h4>
            <p className="text-sm text-muted-foreground">Ensemble + Transformer analysis</p>
          </div>
          <div className="space-y-2">
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto">
              <span className="text-primary font-bold">4</span>
            </div>
            <h4 className="font-semibold">Alerts</h4>
            <p className="text-sm text-muted-foreground">Slack, Email, Dashboard</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;