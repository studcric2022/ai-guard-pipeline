import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertTriangle, Shield, Clock, Mail, MessageSquare, Bell } from 'lucide-react';

interface Alert {
  id: string;
  severity: 'high' | 'medium' | 'low';
  type: string;
  message: string;
  timestamp: string;
  source: string;
  status: 'active' | 'investigating' | 'resolved';
}

const mockAlerts: Alert[] = [
  {
    id: '1',
    severity: 'high',
    type: 'Suspicious Activity',
    message: 'Unusual network requests detected during build process in frontend-app',
    timestamp: '2024-01-15T10:28:45Z',
    source: 'GitHub Actions',
    status: 'active'
  },
  {
    id: '2',
    severity: 'medium',
    type: 'Performance Anomaly',
    message: 'Build time increased by 300% compared to baseline',
    timestamp: '2024-01-15T10:15:22Z',
    source: 'Jenkins',
    status: 'investigating'
  },
  {
    id: '3',
    severity: 'low',
    type: 'Configuration Change',
    message: 'New environment variable added to deployment configuration',
    timestamp: '2024-01-15T09:45:33Z',
    source: 'CircleCI',
    status: 'resolved'
  },
  {
    id: '4',
    severity: 'high',
    type: 'Security Threat',
    message: 'Potential code injection attempt detected in API service',
    timestamp: '2024-01-15T09:32:18Z',
    source: 'GitHub Actions',
    status: 'resolved'
  }
];

const AlertsPanel = () => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'secondary';
      case 'low':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'destructive';
      case 'investigating':
        return 'secondary';
      case 'resolved':
        return 'default';
      default:
        return 'outline';
    }
  };

  const activeAlerts = mockAlerts.filter(alert => alert.status === 'active');
  const allAlerts = mockAlerts;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Alert Summary */}
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Alert Summary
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
                <Badge variant="destructive">1</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-accent/10">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium">Medium Priority</span>
                </div>
                <Badge variant="secondary">1</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-primary/10">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Low Priority</span>
                </div>
                <Badge variant="outline">1</Badge>
              </div>
            </div>

            {/* Alert Channels */}
            <div className="pt-4 border-t border-border space-y-3">
              <h4 className="text-sm font-medium">Alert Channels</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    <span className="text-sm">Slack</span>
                  </div>
                  <Badge variant="default" className="text-xs">Connected</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary" />
                    <span className="text-sm">Email</span>
                  </div>
                  <Badge variant="default" className="text-xs">Connected</Badge>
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
            Recent Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-80">
            <div className="space-y-3">
              {allAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant={getSeverityColor(alert.severity)} className="text-xs">
                          {alert.severity.toUpperCase()}
                        </Badge>
                        <Badge variant={getStatusColor(alert.status)} className="text-xs">
                          {alert.status.toUpperCase()}
                        </Badge>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    
                    <h4 className="font-medium text-sm">{alert.type}</h4>
                    <p className="text-sm text-muted-foreground">{alert.message}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Source: {alert.source}</span>
                      {alert.status === 'active' && (
                        <Button size="sm" variant="outline" className="text-xs h-7">
                          Investigate
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default AlertsPanel;