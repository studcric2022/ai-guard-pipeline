import { useState } from 'react';
import { useAuth } from '@/components/AuthProvider';
import RepositorySelection from '@/components/dashboard/RepositorySelection';
import LogsMonitoring from '@/components/dashboard/LogsMonitoring';
import AnomalyDetection from '@/components/dashboard/AnomalyDetection';
import AlertsPanel from '@/components/dashboard/AlertsPanel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const [selectedRepo, setSelectedRepo] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold gradient-text">AI Security Dashboard</h1>
            {selectedRepo && (
              <div className="text-sm text-muted-foreground">
                Monitoring: <span className="text-primary font-medium">{selectedRepo}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <img 
                src={user?.avatar_url} 
                alt={user?.name}
                className="w-8 h-8 rounded-full"
              />
              <span className="text-sm font-medium">{user?.name}</span>
            </div>
            <Button variant="outline" size="sm" onClick={signOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Repository Selection */}
          <div className="col-span-12 lg:col-span-4">
            <RepositorySelection onRepoSelect={setSelectedRepo} selectedRepo={selectedRepo} />
          </div>

          {/* Main Dashboard Content */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            {!selectedRepo ? (
              <Card className="gradient-card">
                <CardContent className="p-12 text-center">
                  <h3 className="text-xl font-semibold mb-4">Welcome to AI Security Dashboard</h3>
                  <p className="text-muted-foreground">
                    Select a repository from the left to start monitoring CI/CD pipelines for security anomalies.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* System Status */}
                <Card className="gradient-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-primary rounded-full pulse-flow" />
                      System Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">Active</div>
                        <div className="text-sm text-muted-foreground">Monitoring</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">1.2s</div>
                        <div className="text-sm text-muted-foreground">Avg Latency</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-accent">87%</div>
                        <div className="text-sm text-muted-foreground">Accuracy</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-secondary">12</div>
                        <div className="text-sm text-muted-foreground">Threats Blocked</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Logs Monitoring */}
                <LogsMonitoring />

                {/* Anomaly Detection */}
                <AnomalyDetection />

                {/* Alerts Panel */}
                <AlertsPanel />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;