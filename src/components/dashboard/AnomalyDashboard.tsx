import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Activity, 
  Shield, 
  TrendingUp, 
  AlertTriangle, 
  Download,
  RefreshCw,
  Eye,
  GitBranch,
  Server
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface OverviewMetrics {
  total_anomalies: number;
  total_logs: number;
  detection_rate: string;
  accuracy: string;
  precision: string;
  recall: string;
  f1_score: string;
  avg_confidence: string;
}

interface AnomalyDistribution {
  attack_types: Array<{ name: string; value: number }>;
  pipelines: Array<{ name: string; value: number }>;
  stages: Array<{ name: string; value: number }>;
}

interface TimeSeriesData {
  time_series: Array<{
    time: string;
    normal: number;
    anomalies: number;
    github: number;
    jenkins: number;
  }>;
}

export const AnomalyDashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState('24h');
  const [refreshing, setRefreshing] = useState(false);
  const [overviewMetrics, setOverviewMetrics] = useState<OverviewMetrics | null>(null);
  const [anomalyDistribution, setAnomalyDistribution] = useState<AnomalyDistribution | null>(null);
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesData | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadDashboardData();
    
    // Set up real-time subscription for anomaly logs
    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'anomaly_logs'
        },
        (payload) => {
          console.log('New anomaly detected:', payload);
          loadDashboardData(); // Refresh data when new anomaly is detected
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [timeRange]);

  const loadDashboardData = async () => {
    setRefreshing(true);
    try {
      // Load overview metrics
      const { data: overview, error: overviewError } = await supabase.functions.invoke('dashboard-analytics', {
        body: { action: 'get_overview_metrics', timeRange }
      });

      if (overviewError) throw overviewError;
      setOverviewMetrics(overview);

      // Load anomaly distribution
      const { data: distribution, error: distributionError } = await supabase.functions.invoke('dashboard-analytics', {
        body: { action: 'get_anomaly_distribution', timeRange }
      });

      if (distributionError) throw distributionError;
      setAnomalyDistribution(distribution);

      // Load time series data
      const { data: timeSeries, error: timeSeriesError } = await supabase.functions.invoke('dashboard-analytics', {
        body: { action: 'get_time_series', timeRange }
      });

      if (timeSeriesError) throw timeSeriesError;
      setTimeSeriesData(timeSeries);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      toast({
        title: "Error",
        description: "Failed to load dashboard data",
        variant: "destructive"
      });
    } finally {
      setRefreshing(false);
    }
  };

  const exportData = async (format: string) => {
    try {
      const { data, error } = await supabase.functions.invoke('dashboard-analytics', {
        body: { 
          action: 'export_data',
          format,
          timeRange,
          filters: {}
        }
      });

      if (error) throw error;

      // Create download link
      const blob = new Blob([data], { 
        type: format === 'csv' ? 'text/csv' : 'application/json' 
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `anomaly_logs_${Date.now()}.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast({
        title: "Success",
        description: `Data exported as ${format.toUpperCase()}`,
      });
    } catch (error) {
      console.error('Export error:', error);
      toast({
        title: "Error",
        description: "Failed to export data",
        variant: "destructive"
      });
    }
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658'];

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold">Anomaly Detection Dashboard</h2>
          <Badge variant="outline" className="flex items-center gap-1">
            <Activity className="h-3 w-3" />
            Real-time Monitoring
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">Last Hour</SelectItem>
              <SelectItem value="6h">Last 6 Hours</SelectItem>
              <SelectItem value="24h">Last 24 Hours</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={loadDashboardData}
            disabled={refreshing}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => exportData('json')}
          >
            <Download className="h-4 w-4 mr-2" />
            Export JSON
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => exportData('csv')}
          >
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Overview KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <div className="text-2xl font-bold">{overviewMetrics?.total_anomalies || 0}</div>
            </div>
            <p className="text-sm text-muted-foreground">Anomalies</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-blue-500" />
              <div className="text-2xl font-bold">{overviewMetrics?.accuracy || '0'}%</div>
            </div>
            <p className="text-sm text-muted-foreground">Accuracy</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <div className="text-2xl font-bold">{overviewMetrics?.precision || '0'}%</div>
            </div>
            <p className="text-sm text-muted-foreground">Precision</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-purple-500" />
              <div className="text-2xl font-bold">{overviewMetrics?.recall || '0'}%</div>
            </div>
            <p className="text-sm text-muted-foreground">Recall</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-orange-500" />
              <div className="text-2xl font-bold">{overviewMetrics?.f1_score || '0'}%</div>
            </div>
            <p className="text-sm text-muted-foreground">F1 Score</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-indigo-500" />
              <div className="text-2xl font-bold">{overviewMetrics?.detection_rate || '0'}%</div>
            </div>
            <p className="text-sm text-muted-foreground">Detection Rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-teal-500" />
              <div className="text-2xl font-bold">{overviewMetrics?.avg_confidence || '0'}</div>
            </div>
            <p className="text-sm text-muted-foreground">Avg Confidence</p>
          </CardContent>
        </Card>
      </div>

      {/* Time Series Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Real-time Anomaly Detection</CardTitle>
          <CardDescription>
            Live monitoring of normal traffic vs anomalies over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={timeSeriesData?.time_series || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="time" 
                tickFormatter={(time) => new Date(time).toLocaleTimeString()}
              />
              <YAxis />
              <Tooltip 
                labelFormatter={(time) => new Date(time).toLocaleString()}
              />
              <Area
                type="monotone"
                dataKey="normal"
                stackId="1"
                stroke="#00C49F"
                fill="#00C49F"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="anomalies"
                stackId="1"
                stroke="#FF8042"
                fill="#FF8042"
                fillOpacity={0.8}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Distribution Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attack Types Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Attack Types</CardTitle>
            <CardDescription>
              Distribution of detected anomalies by attack type
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={anomalyDistribution?.attack_types || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {(anomalyDistribution?.attack_types || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {(anomalyDistribution?.attack_types || []).map((entry, index) => (
                <div key={entry.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span>{entry.name}</span>
                  </div>
                  <span className="font-medium">{entry.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pipeline Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>CI/CD Pipelines</CardTitle>
            <CardDescription>
              Anomalies detected by pipeline source
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={anomalyDistribution?.pipelines || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#0088FE" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Stage Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>CI/CD Stages</CardTitle>
            <CardDescription>
              Anomalies by pipeline stage
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={anomalyDistribution?.stages || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#00C49F" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};