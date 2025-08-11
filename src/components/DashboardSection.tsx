import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import dashboardPreview from "@/assets/dashboard-preview-new.jpg";

const DashboardSection = () => {
  return (
    <section className="py-20 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Dashboard Preview</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Monitor your CI/CD pipelines with beautiful, real-time visualizations
          </p>
        </div>
        
        <div className="gradient-card rounded-2xl p-8 mb-12">
          <img 
            src={dashboardPreview} 
            alt="Dashboard preview showing real-time anomaly detection graphs, metrics panels, and alert notifications"
            className="w-full rounded-xl shadow-2xl"
          />
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="gradient-card">
            <CardContent className="p-6">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full pulse-flow" />
                Live Monitoring
              </h4>
              <p className="text-muted-foreground text-sm mb-4">
                Real-time anomaly detection with interactive charts and metrics
              </p>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">Grafana</Badge>
                <Badge variant="secondary">ELK Stack</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="gradient-card">
            <CardContent className="p-6">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <div className="w-3 h-3 bg-accent rounded-full pulse-flow" />
                Smart Alerts
              </h4>
              <p className="text-muted-foreground text-sm mb-4">
                Intelligent notifications via Slack, email, and in-app alerts
              </p>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">Slack</Badge>
                <Badge variant="secondary">Email</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="gradient-card">
            <CardContent className="p-6">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <div className="w-3 h-3 bg-secondary rounded-full pulse-flow" />
                Analytics
              </h4>
              <p className="text-muted-foreground text-sm mb-4">
                Deep insights into pipeline performance and security trends
              </p>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">Trends</Badge>
                <Badge variant="secondary">Reports</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DashboardSection;