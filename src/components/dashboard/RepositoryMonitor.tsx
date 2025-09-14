import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/components/AuthProvider';
import { useToast } from '@/hooks/use-toast';
import { githubApi } from '@/services/githubApi';
import { anomalyDetection } from '@/services/anomalyDetection';
import { 
  GitBranch, 
  Star, 
  Eye, 
  Users, 
  Shield, 
  Activity,
  RefreshCw,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface RepositoryMonitorProps {
  repository: { full_name: string; name: string } | null;
}

const RepositoryMonitor = ({ repository }: RepositoryMonitorProps) => {
  const [repoStats, setRepoStats] = useState<any>(null);
  const [securityStatus, setSecurityStatus] = useState({ alerts: 0, status: 'safe' });
  const [isProcessing, setIsProcessing] = useState(false);
  const { session } = useAuth();
  const { toast } = useToast();

  const processRepositoryData = async () => {
    if (!repository || !session) return;
    
    setIsProcessing(true);
    try {
      // Fetch comprehensive repository data
      const [stats, workflowRuns, commits, securityAlerts] = await Promise.all([
        githubApi.getRepositoryStats(session, repository.full_name),
        githubApi.getWorkflowRuns(session, repository.full_name, 20),
        githubApi.getCommits(session, repository.full_name, 20),
        githubApi.getSecurityAlerts(session, repository.full_name)
      ]);

      setRepoStats(stats);
      setSecurityStatus({
        alerts: securityAlerts.length,
        status: securityAlerts.length > 0 ? 'warning' : 'safe'
      });

      // Process data through ML anomaly detection
      const anomalyLogs = [];
      
      // Process workflow runs
      for (const run of workflowRuns.slice(0, 10)) {
        const log = await anomalyDetection.processWorkflowRun(run, repository.full_name);
        if (log) anomalyLogs.push(log);
      }

      // Process commits
      for (const commit of commits.slice(0, 5)) {
        const log = await anomalyDetection.processCommit(commit, repository.full_name);
        if (log) anomalyLogs.push(log);
      }

      // Process security alerts
      for (const alert of securityAlerts) {
        const log = await anomalyDetection.processSecurityAlert(alert, repository.full_name);
        anomalyLogs.push(log);
      }

      // Store all processed logs
      if (anomalyLogs.length > 0) {
        await anomalyDetection.storeAnomalyLogs(anomalyLogs);
      }

      toast({
        title: "Repository Analysis Complete",
        description: `Processed ${workflowRuns.length} workflows, ${commits.length} commits, found ${anomalyLogs.filter(l => l.is_anomaly).length} anomalies`,
      });

    } catch (error) {
      console.error('Error processing repository:', error);
      toast({
        title: "Error",
        description: "Failed to process repository data",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (repository) {
      processRepositoryData();
    }
  }, [repository]);

  if (!repository) {
    return (
      <Card className="gradient-card">
        <CardContent className="text-center py-8">
          <GitBranch className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Select a repository to start comprehensive monitoring</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Repository Overview */}
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitBranch className="w-5 h-5" />
              Repository Monitor: {repository.name}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={processRepositoryData}
              disabled={isProcessing}
              className="gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${isProcessing ? 'animate-spin' : ''}`} />
              Analyze
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="text-lg font-bold">{repoStats?.stars || 0}</span>
              </div>
              <p className="text-xs text-muted-foreground">Stars</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <GitBranch className="w-4 h-4 text-blue-500" />
                <span className="text-lg font-bold">{repoStats?.forks || 0}</span>
              </div>
              <p className="text-xs text-muted-foreground">Forks</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Users className="w-4 h-4 text-green-500" />
                <span className="text-lg font-bold">{repoStats?.contributors || 0}</span>
              </div>
              <p className="text-xs text-muted-foreground">Contributors</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                {securityStatus.status === 'safe' ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                )}
                <span className="text-lg font-bold">{securityStatus.alerts}</span>
              </div>
              <p className="text-xs text-muted-foreground">Security Alerts</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Processing Status */}
      {isProcessing && (
        <Card className="gradient-card">
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 animate-pulse text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium">AI Analysis in Progress</p>
                <p className="text-xs text-muted-foreground">
                  Running CNN-LSTM anomaly detection on repository data...
                </p>
              </div>
            </div>
            <Progress value={isProcessing ? 75 : 100} className="mt-3" />
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default RepositoryMonitor;