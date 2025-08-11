import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Activity, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface LogEntry {
  id: string;
  timestamp: string;
  source: string;
  level: 'info' | 'warning' | 'error' | 'success';
  message: string;
  pipeline: string;
}

const mockLogs: LogEntry[] = [
  {
    id: '1',
    timestamp: '2024-01-15T10:30:45Z',
    source: 'GitHub Actions',
    level: 'success',
    message: 'Build completed successfully for frontend-app',
    pipeline: 'CI/CD'
  },
  {
    id: '2',
    timestamp: '2024-01-15T10:28:12Z',
    source: 'GitHub Actions',
    level: 'info',
    message: 'Running tests for API endpoints',
    pipeline: 'Testing'
  },
  {
    id: '3',
    timestamp: '2024-01-15T10:25:33Z',
    source: 'Jenkins',
    level: 'warning',
    message: 'Unusual memory usage detected in deployment phase',
    pipeline: 'Deployment'
  },
  {
    id: '4',
    timestamp: '2024-01-15T10:22:18Z',
    source: 'GitHub Actions',
    level: 'error',
    message: 'Suspicious network activity during build process',
    pipeline: 'Security'
  },
  {
    id: '5',
    timestamp: '2024-01-15T10:20:05Z',
    source: 'CircleCI',
    level: 'info',
    message: 'Starting build process for commit abc123',
    pipeline: 'CI/CD'
  },
  {
    id: '6',
    timestamp: '2024-01-15T10:18:42Z',
    source: 'GitHub Actions',
    level: 'success',
    message: 'Security scan completed - no vulnerabilities found',
    pipeline: 'Security'
  }
];

const LogsMonitoring = () => {
  const getLogIcon = (level: string) => {
    switch (level) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-primary" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-accent" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      default:
        return <Activity className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getLogBadgeVariant = (level: string) => {
    switch (level) {
      case 'success':
        return 'default';
      case 'warning':
        return 'secondary';
      case 'error':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <Card className="gradient-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Live CI/CD Logs
          <div className="w-2 h-2 bg-primary rounded-full pulse-flow ml-auto" />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80">
          <div className="space-y-3">
            {mockLogs.map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start gap-3">
                  {getLogIcon(log.level)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant={getLogBadgeVariant(log.level)} className="text-xs">
                        {log.level.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {log.pipeline}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{log.source}</span>
                    </div>
                    <p className="text-sm font-medium mb-1">{log.message}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
        
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-primary">127</div>
              <div className="text-xs text-muted-foreground">Logs Processed</div>
            </div>
            <div>
              <div className="text-lg font-bold text-accent">3</div>
              <div className="text-xs text-muted-foreground">Anomalies Found</div>
            </div>
            <div>
              <div className="text-lg font-bold text-secondary">99.2%</div>
              <div className="text-xs text-muted-foreground">System Health</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LogsMonitoring;