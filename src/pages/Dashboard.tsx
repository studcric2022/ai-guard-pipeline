import { useState } from 'react';
import { useAuth } from '@/components/AuthProvider';
import GitHubRepositorySelector from '@/components/dashboard/GitHubRepositorySelector';
import PipelineMonitor from '@/components/dashboard/PipelineMonitor';
import LogsMonitoring from '@/components/dashboard/LogsMonitoring';
import { AnomalyDashboard } from '@/components/dashboard/AnomalyDashboard';
import AlertsPanel from '@/components/dashboard/AlertsPanel';
import RepositoryMonitor from '@/components/dashboard/RepositoryMonitor';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogOut, Shield, Activity, AlertTriangle, Clock } from 'lucide-react';

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const [selectedRepo, setSelectedRepo] = useState<any | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Enhanced Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <h1 className="text-2xl font-bold gradient-text">AI Security Dashboard</h1>
              </div>
              {selectedRepo && (
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full">
                  <div className="w-2 h-2 bg-primary rounded-full pulse-flow" />
                  <span className="text-sm text-muted-foreground">Monitoring:</span>
                  <span className="text-sm text-primary font-medium">{selectedRepo?.name}</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-3 px-3 py-2 bg-card rounded-lg border">
                <img 
                  src={user?.user_metadata?.avatar_url || 'https://github.com/github.png'} 
                  alt={user?.user_metadata?.full_name || user?.email}
                  className="w-7 h-7 rounded-full"
                />
                <span className="text-sm font-medium">{user?.user_metadata?.full_name || user?.email}</span>
              </div>
              <Button variant="outline" size="sm" onClick={signOut}>
                <LogOut className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Sign Out</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {!selectedRepo ? (
          /* Welcome State - Centered Layout */
          <div className="flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-200px)]">
            {/* Repository Selection - Left Side */}
            <div className="lg:w-1/3">
              <GitHubRepositorySelector onRepoSelect={setSelectedRepo} selectedRepo={selectedRepo} />
            </div>
            
            {/* Welcome Content - Right Side */}
            <div className="lg:w-2/3 flex items-center justify-center">
              <Card className="gradient-card w-full max-w-2xl">
                <CardContent className="p-12 text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 gradient-text">Welcome to AI Security Dashboard</h3>
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    Monitor your CI/CD pipelines with advanced AI-powered security analysis. 
                    Select a repository to start detecting anomalies and potential threats in real-time.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                    <div className="flex flex-col items-center gap-2">
                      <Activity className="w-6 h-6 text-primary" />
                      <span className="font-medium">Real-time Monitoring</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <AlertTriangle className="w-6 h-6 text-accent" />
                      <span className="font-medium">Anomaly Detection</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <Shield className="w-6 h-6 text-secondary" />
                      <span className="font-medium">Threat Prevention</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          /* Dashboard Content - Multi-column Layout */
          <div className="space-y-8">
            {/* Top Row - Repository Info & Quick Stats */}
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
              {/* Repository Selection - Compact */}
              <div className="xl:col-span-2">
                <GitHubRepositorySelector onRepoSelect={setSelectedRepo} selectedRepo={selectedRepo} />
              </div>

              {/* System Status - Enhanced */}
              <div className="xl:col-span-3">
                <Card className="gradient-card h-full">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <div className="w-3 h-3 bg-primary rounded-full pulse-flow" />
                      System Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="text-center p-3 rounded-lg bg-primary/5 border border-primary/20">
                        <div className="flex items-center justify-center mb-2">
                          <Activity className="w-5 h-5 text-primary" />
                        </div>
                        <div className="text-xl font-bold text-primary">Active</div>
                        <div className="text-xs text-muted-foreground">Monitoring</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-card border">
                        <div className="flex items-center justify-center mb-2">
                          <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <div className="text-xl font-bold text-primary">1.2s</div>
                        <div className="text-xs text-muted-foreground">Avg Latency</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-accent/5 border border-accent/20">
                        <div className="flex items-center justify-center mb-2">
                          <Shield className="w-5 h-5 text-accent" />
                        </div>
                        <div className="text-xl font-bold text-accent">87%</div>
                        <div className="text-xs text-muted-foreground">Accuracy</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-secondary/5 border border-secondary/20">
                        <div className="flex items-center justify-center mb-2">
                          <AlertTriangle className="w-5 h-5 text-secondary" />
                        </div>
                        <div className="text-xl font-bold text-secondary">12</div>
                        <div className="text-xs text-muted-foreground">Threats Blocked</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Middle Row - Pipeline Monitor */}
            <div className="w-full mb-6">
              <PipelineMonitor repository={selectedRepo} />
            </div>

            {/* Monitoring Components */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Logs Monitoring */}
              <div className="space-y-6">
                <LogsMonitoring />
              </div>

              {/* Anomaly Detection */}
              <div className="space-y-6">
                <AnomalyDetection />
              </div>
            </div>

            {/* Bottom Row - Alerts Panel (Full Width) */}
            <div className="w-full">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
            <LogsMonitoring />
            <div><AlertsPanel /></div>
          </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;