import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { 
  Activity, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  GitCommit,
  User,
  Calendar
} from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { githubApi } from '@/services/githubApi';
import { anomalyDetection } from '@/services/anomalyDetection';

interface WorkflowRun {
  id: number;
  name: string;
  display_title: string;
  status: string;
  conclusion: string | null;
  workflow_id: number;
  head_branch: string;
  head_sha: string;
  run_attempt: number;
  created_at: string;
  updated_at: string;
  actor: {
    login: string;
    avatar_url: string;
  };
  head_commit: {
    message: string;
    author: {
      name: string;
    };
  };
}

interface PipelineMonitorProps {
  repository: { full_name: string; name: string } | null;
}

const PipelineMonitor = ({ repository }: PipelineMonitorProps) => {
  const [workflowRuns, setWorkflowRuns] = useState<WorkflowRun[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { user, session } = useAuth();
  const { toast } = useToast();

  const fetchWorkflowRuns = async () => {
    if (!repository || !user || !session) return;
    
    setIsLoading(true);
    try {
      // Fetch workflow runs using GitHub API service
      const runs = await githubApi.getWorkflowRuns(session, repository.full_name, 50);
      setWorkflowRuns(runs);
      
      // Process runs for anomaly detection
      const anomalyLogs = [];
      for (const run of runs.slice(0, 10)) { // Process recent runs
        const log = await anomalyDetection.processWorkflowRun(run, repository.full_name);
        if (log) {
          anomalyLogs.push(log);
        }
      }
      
      // Store anomaly logs in database
      if (anomalyLogs.length > 0) {
        await anomalyDetection.storeAnomalyLogs(anomalyLogs);
      }
      
      toast({
        title: "Workflow runs updated",
        description: `Found ${runs.length} recent runs, processed ${anomalyLogs.length} potential anomalies`,
      });
    } catch (error) {
      console.error('Error fetching workflow runs:', error);
      toast({
        title: "Error",
        description: "Failed to fetch workflow runs",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (repository) {
      fetchWorkflowRuns();
      // Set up auto-refresh every 30 seconds
      const interval = setInterval(fetchWorkflowRuns, 30000);
      return () => clearInterval(interval);
    }
  }, [repository]);

  const getStatusIcon = (status: string, conclusion: string | null) => {
    if (status === 'in_progress' || status === 'queued') {
      return <Clock className="w-4 h-4 text-yellow-500" />;
    }
    
    switch (conclusion) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'failure':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-gray-500" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
    }
  };

  const getStatusBadge = (status: string, conclusion: string | null) => {
    if (status === 'in_progress') {
      return <Badge variant="default" className="text-xs">Running</Badge>;
    }
    if (status === 'queued') {
      return <Badge variant="secondary" className="text-xs">Queued</Badge>;
    }
    
    switch (conclusion) {
      case 'success':
        return <Badge className="text-xs bg-green-500 hover:bg-green-600">Success</Badge>;
      case 'failure':
        return <Badge variant="destructive" className="text-xs">Failed</Badge>;
      case 'cancelled':
        return <Badge variant="outline" className="text-xs">Cancelled</Badge>;
      default:
        return <Badge variant="secondary" className="text-xs">Unknown</Badge>;
    }
  };

  const formatDuration = (createdAt: string, updatedAt: string) => {
    const start = new Date(createdAt);
    const end = new Date(updatedAt);
    const diffMs = end.getTime() - start.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffSeconds = Math.floor((diffMs % (1000 * 60)) / 1000);
    
    if (diffMinutes > 0) {
      return `${diffMinutes}m ${diffSeconds}s`;
    }
    return `${diffSeconds}s`;
  };

  if (!repository) {
    return (
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            CI/CD Pipeline Monitor
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground">
            Select a repository to monitor its CI/CD pipelines
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="gradient-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            CI/CD Pipeline Monitor
            <Badge variant="outline" className="text-xs">
              {repository.name}
            </Badge>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchWorkflowRuns}
            disabled={isLoading}
            className="gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          <div className="space-y-4 pr-4">
            {isLoading && workflowRuns.length === 0 ? (
              <div className="text-center py-8">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Loading workflow runs...</p>
              </div>
            ) : workflowRuns.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">
                  No workflow runs found for this repository
                </p>
              </div>
            ) : (
              workflowRuns.map((run) => (
                <div
                  key={run.id}
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-all"
                >
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(run.status, run.conclusion)}
                        <div>
                          <h4 className="font-medium text-sm">{run.name}</h4>
                          <p className="text-xs text-muted-foreground">
                            #{run.run_attempt} • {run.head_branch}
                          </p>
                        </div>
                      </div>
                      {getStatusBadge(run.status, run.conclusion)}
                    </div>

                    {/* Commit info */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <GitCommit className="w-3 h-3" />
                      <span className="truncate max-w-xs">
                        {run.head_commit?.message || run.display_title}
                      </span>
                    </div>

                    {/* Author and timing */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <User className="w-3 h-3" />
                        <span>{run.actor?.login || run.head_commit?.author?.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDuration(run.created_at, run.updated_at)}</span>
                      </div>
                    </div>

                    {/* SHA */}
                    <div className="text-xs text-muted-foreground font-mono">
                      {run.head_sha.substring(0, 7)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>

        {/* Summary stats */}
        {workflowRuns.length > 0 && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-lg font-semibold text-green-500">
                  {workflowRuns.filter(r => r.conclusion === 'success').length}
                </p>
                <p className="text-xs text-muted-foreground">Success</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-red-500">
                  {workflowRuns.filter(r => r.conclusion === 'failure').length}
                </p>
                <p className="text-xs text-muted-foreground">Failed</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-yellow-500">
                  {workflowRuns.filter(r => r.status === 'in_progress' || r.status === 'queued').length}
                </p>
                <p className="text-xs text-muted-foreground">Running</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PipelineMonitor;