import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Activity, AlertTriangle, CheckCircle, Clock, RefreshCw } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface LogEntry {
  id: string;
  timestamp: string;
  pipeline: string;
  stage: string;
  prediction: string;
  is_anomaly: boolean;
  confidence: number;
  flow_id: string;
}

const LogsMonitoring = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [metrics, setMetrics] = useState({ totalLogs: 0, anomalies: 0, systemHealth: 0 });
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchLogs = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      // Fetch recent anomaly logs
      const { data: anomalyLogs, error } = await supabase
        .from('anomaly_logs')
        .select('*')
        .eq('user_id', user.id)
        .order('timestamp', { ascending: false })
        .limit(50);

      if (error) throw error;

      const processedLogs: LogEntry[] = (anomalyLogs || []).map(log => ({
        id: log.id,
        timestamp: log.timestamp,
        pipeline: log.pipeline,
        stage: log.stage,
        prediction: log.prediction,
        is_anomaly: log.is_anomaly,
        confidence: log.confidence,
        flow_id: log.flow_id
      }));

      setLogs(processedLogs);

      // Calculate metrics
      const totalLogs = processedLogs.length;
      const anomalies = processedLogs.filter(log => log.is_anomaly).length;
      const systemHealth = Math.max(0, Math.min(100, ((totalLogs - anomalies) / Math.max(totalLogs, 1)) * 100));

      setMetrics({ totalLogs, anomalies, systemHealth });
    } catch (error) {
      console.error('Error fetching logs:', error);
      toast({
        title: "Error",
        description: "Failed to fetch monitoring logs",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchLogs();
      
      // Set up real-time subscription for new logs
      const channel = supabase
        .channel('logs-monitoring')
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'anomaly_logs',
            filter: `user_id=eq.${user.id}`
          },
          (payload) => {
            console.log('New log detected:', payload);
            fetchLogs(); // Refresh logs when new ones are added
          }
        )
        .subscribe();

      // Auto-refresh every 30 seconds
      const interval = setInterval(fetchLogs, 30000);

      return () => {
        supabase.removeChannel(channel);
        clearInterval(interval);
      };
    }
  }, [user]);

  const getLogIcon = (isAnomaly: boolean, prediction: string) => {
    if (isAnomaly) {
      if (prediction.toLowerCase().includes('critical') || prediction.toLowerCase().includes('high')) {
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      }
      return <AlertTriangle className="w-4 h-4 text-accent" />;
    }
    return <CheckCircle className="w-4 h-4 text-primary" />;
  };

  const getLogBadgeVariant = (isAnomaly: boolean, prediction: string) => {
    if (!isAnomaly) return 'default';
    
    if (prediction.toLowerCase().includes('critical') || prediction.toLowerCase().includes('ddos') || prediction.toLowerCase().includes('malware')) {
      return 'destructive';
    }
    return 'secondary';
  };

  const getLogLevel = (isAnomaly: boolean, prediction: string) => {
    if (!isAnomaly) return 'success';
    
    if (prediction.toLowerCase().includes('critical') || prediction.toLowerCase().includes('high')) {
      return 'error';
    }
    return 'warning';
  };

  return (
    <Card className="gradient-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Live CI/CD Logs
            <div className="w-2 h-2 bg-primary rounded-full pulse-flow" />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchLogs}
            disabled={isLoading}
            className="gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80">
          <div className="space-y-3">
            {isLoading && logs.length === 0 ? (
              <div className="text-center py-8">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Loading logs...</p>
              </div>
            ) : logs.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">
                  No logs available. Start monitoring repositories to see activity.
                </p>
              </div>
            ) : (
              logs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    {getLogIcon(log.is_anomaly, log.prediction)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant={getLogBadgeVariant(log.is_anomaly, log.prediction)} className="text-xs">
                          {getLogLevel(log.is_anomaly, log.prediction).toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {log.stage}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{log.pipeline}</span>
                        {log.is_anomaly && (
                          <Badge variant="outline" className="text-xs">
                            Confidence: {(log.confidence * 100).toFixed(1)}%
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm font-medium mb-1">
                        {log.is_anomaly ? `${log.prediction} detected` : 'Normal activity'} - Flow {log.flow_id}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
        
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-primary">{metrics.totalLogs}</div>
              <div className="text-xs text-muted-foreground">Logs Processed</div>
            </div>
            <div>
              <div className="text-lg font-bold text-accent">{metrics.anomalies}</div>
              <div className="text-xs text-muted-foreground">Anomalies Found</div>
            </div>
            <div>
              <div className="text-lg font-bold text-secondary">{metrics.systemHealth.toFixed(1)}%</div>
              <div className="text-xs text-muted-foreground">System Health</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LogsMonitoring;