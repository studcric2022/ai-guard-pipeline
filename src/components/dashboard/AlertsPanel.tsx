import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertTriangle, Shield, Clock, Mail, MessageSquare, Bell, RefreshCw } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Alert {
  id: string;
  prediction: string;
  confidence: number;
  timestamp: string;
  pipeline: string;
  stage: string;
  is_anomaly: boolean;
  flow_id: string;
}

const AlertsPanel = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [alertSummary, setAlertSummary] = useState({ high: 0, medium: 0, low: 0 });
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchAlerts = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      // Fetch recent anomalies (alerts are anomalies with high confidence)
      const { data: anomalyLogs, error } = await supabase
        .from('anomaly_logs')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_anomaly', true)
        .gte('confidence', 0.6) // Only high-confidence anomalies
        .order('timestamp', { ascending: false })
        .limit(20);

      if (error) throw error;

      const processedAlerts: Alert[] = (anomalyLogs || []).map(log => ({
        id: log.id,
        prediction: log.prediction,
        confidence: log.confidence,
        timestamp: log.timestamp,
        pipeline: log.pipeline,
        stage: log.stage,
        is_anomaly: log.is_anomaly,
        flow_id: log.flow_id
      }));

      setAlerts(processedAlerts);

      // Calculate alert summary
      const high = processedAlerts.filter(alert => alert.confidence >= 0.9).length;
      const medium = processedAlerts.filter(alert => alert.confidence >= 0.75 && alert.confidence < 0.9).length;
      const low = processedAlerts.filter(alert => alert.confidence >= 0.6 && alert.confidence < 0.75).length;

      setAlertSummary({ high, medium, low });
    } catch (error) {
      console.error('Error fetching alerts:', error);
      toast({
        title: "Error",
        description: "Failed to fetch security alerts",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchAlerts();
      
      // Set up real-time subscription for new alerts
      const channel = supabase
        .channel('alerts-monitoring')
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'anomaly_logs',
            filter: `user_id=eq.${user.id}`
          },
          (payload) => {
            // Only refresh if it's a high-confidence anomaly
            if (payload.new.is_anomaly && payload.new.confidence >= 0.6) {
              console.log('New alert detected:', payload);
              fetchAlerts();
            }
          }
        )
        .subscribe();

      // Auto-refresh every 60 seconds
      const interval = setInterval(fetchAlerts, 60000);

      return () => {
        supabase.removeChannel(channel);
        clearInterval(interval);
      };
    }
  }, [user]);

  const getSeverityColor = (confidence: number) => {
    if (confidence >= 0.9) return 'destructive';
    if (confidence >= 0.75) return 'secondary';
    return 'outline';
  };

  const getSeverityLevel = (confidence: number): string => {
    if (confidence >= 0.9) return 'high';
    if (confidence >= 0.75) return 'medium';
    return 'low';
  };

  const getAlertMessage = (prediction: string, stage: string, flowId: string): string => {
    return `${prediction} detected in ${stage} stage - Flow ${flowId}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Alert Summary */}
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Alert Summary
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchAlerts}
              disabled={isLoading}
              className="gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-destructive/10">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  <span className="text-sm font-medium">High Priority</span>
                </div>
                <Badge variant="destructive">{alertSummary.high}</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-accent/10">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium">Medium Priority</span>
                </div>
                <Badge variant="secondary">{alertSummary.medium}</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-primary/10">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Low Priority</span>
                </div>
                <Badge variant="outline">{alertSummary.low}</Badge>
              </div>
            </div>

            {/* Alert Channels */}
            <div className="pt-4 border-t border-border space-y-3">
              <h4 className="text-sm font-medium">Alert Channels</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    <span className="text-sm">Real-time Dashboard</span>
                  </div>
                  <Badge variant="default" className="text-xs">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Email Notifications</span>
                  </div>
                  <Badge variant="outline" className="text-xs">Configure</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Alerts */}
      <Card className="gradient-card lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Recent Security Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-80">
            <div className="space-y-3">
              {isLoading && alerts.length === 0 ? (
                <div className="text-center py-8">
                  <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Loading alerts...</p>
                </div>
              ) : alerts.length === 0 ? (
                <div className="text-center py-8">
                  <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground">
                    No security alerts detected. Your system is secure!
                  </p>
                </div>
              ) : (
                alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant={getSeverityColor(alert.confidence)} className="text-xs">
                            {getSeverityLevel(alert.confidence).toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            ACTIVE
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            Confidence: {(alert.confidence * 100).toFixed(1)}%
                          </Badge>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(alert.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      
                      <h4 className="font-medium text-sm">{alert.prediction}</h4>
                      <p className="text-sm text-muted-foreground">
                        {getAlertMessage(alert.prediction, alert.stage, alert.flow_id)}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          Pipeline: {alert.pipeline} | Stage: {alert.stage}
                        </span>
                        <Button size="sm" variant="outline" className="text-xs h-7">
                          Investigate
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default AlertsPanel;