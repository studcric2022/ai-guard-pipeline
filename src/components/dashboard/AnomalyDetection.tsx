import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Brain, Zap, TrendingUp, Shield } from 'lucide-react';

const anomalyData = [
  { time: '10:00', normal: 95, anomalies: 2, confidence: 87 },
  { time: '10:05', normal: 92, anomalies: 5, confidence: 82 },
  { time: '10:10', normal: 88, anomalies: 8, confidence: 79 },
  { time: '10:15', normal: 85, anomalies: 12, confidence: 91 },
  { time: '10:20', normal: 90, anomalies: 7, confidence: 88 },
  { time: '10:25', normal: 94, anomalies: 3, confidence: 92 },
  { time: '10:30', normal: 97, anomalies: 1, confidence: 95 }
];

const modelPerformance = [
  { name: 'Ensemble Model', accuracy: 94, confidence: 92 },
  { name: 'Transformer', accuracy: 89, confidence: 87 },
  { name: 'LSTM Baseline', accuracy: 76, confidence: 74 }
];

const AnomalyDetection = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Real-time Anomaly Detection */}
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Anomaly Detection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Real-time chart */}
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={anomalyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="normal" 
                    stackId="1"
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary) / 0.3)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="anomalies" 
                    stackId="1"
                    stroke="hsl(var(--destructive))" 
                    fill="hsl(var(--destructive) / 0.3)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Current status */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 rounded-lg bg-primary/10">
                <div className="text-2xl font-bold text-primary">1</div>
                <div className="text-xs text-muted-foreground">Active Anomaly</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-secondary/10">
                <div className="text-2xl font-bold text-secondary">95%</div>
                <div className="text-xs text-muted-foreground">Confidence</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Model Performance */}
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Model Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {modelPerformance.map((model, index) => (
              <div key={model.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{model.name}</span>
                  <div className="flex gap-2">
                    <Badge variant={index === 0 ? "default" : "secondary"} className="text-xs">
                      {model.accuracy}% ACC
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {model.confidence}% CONF
                    </Badge>
                  </div>
                </div>
                <Progress value={model.accuracy} className="h-2" />
              </div>
            ))}

            {/* Training Status */}
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Reinforcement Learning</span>
                <Badge variant="default" className="text-xs">
                  <Zap className="w-3 h-3 mr-1" />
                  Training
                </Badge>
              </div>
              <Progress value={68} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                Model adapting to new threat patterns...
              </p>
            </div>

            {/* Feature Extraction */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Feature Extraction</span>
                <div className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-primary" />
                  <span className="text-xs text-primary">Active</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded bg-card/50">
                  <div className="font-medium">Log Patterns</div>
                  <div className="text-muted-foreground">247 features</div>
                </div>
                <div className="p-2 rounded bg-card/50">
                  <div className="font-medium">Behavioral</div>
                  <div className="text-muted-foreground">89 features</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnomalyDetection;