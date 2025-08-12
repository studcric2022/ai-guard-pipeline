import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DarkGlassCard from './DarkGlassCard';

const MetricCard = styled(DarkGlassCard)(({ theme }) => ({
  padding: theme.spacing(3),
  height: '100%',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)'
  }
}));

const MetricValue = styled(Typography)(({ theme }) => ({
  fontSize: '2rem',
  fontWeight: 700,
  marginBottom: theme.spacing(0.5)
}));

const MetricLabel = styled(Typography)(({ theme }) => ({
  color: '#B0BEC5',
  fontSize: '0.875rem'
}));

const MetricIcon = styled(Box)(({ theme }) => ({
  width: '48px',
  height: '48px',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: theme.spacing(2)
}));

interface DashboardMetricsProps {
  metrics: {
    totalRepositories: number;
    activeMonitoring: number;
    totalThreats: number;
    avgResponseTime: number;
    uptime: number;
  };
}

// Mock data for charts
const pipelineSuccessData = [
  { name: 'Mon', success: 95, failed: 5 },
  { name: 'Tue', success: 98, failed: 2 },
  { name: 'Wed', success: 92, failed: 8 },
  { name: 'Thu', success: 97, failed: 3 },
  { name: 'Fri', success: 94, failed: 6 },
  { name: 'Sat', success: 99, failed: 1 },
  { name: 'Sun', success: 96, failed: 4 }
];

const threatDetectionData = [
  { time: '00:00', threats: 2, severity: 1 },
  { time: '04:00', threats: 1, severity: 0.5 },
  { time: '08:00', threats: 5, severity: 2.5 },
  { time: '12:00', threats: 8, severity: 4 },
  { time: '16:00', threats: 3, severity: 1.5 },
  { time: '20:00', threats: 1, severity: 0.5 }
];

const responseTimeData = [
  { time: '00:00', responseTime: 1.1 },
  { time: '04:00', responseTime: 0.9 },
  { time: '08:00', responseTime: 1.3 },
  { time: '12:00', responseTime: 1.5 },
  { time: '16:00', responseTime: 1.2 },
  { time: '20:00', responseTime: 1.0 }
];

const DashboardMetrics: React.FC<DashboardMetricsProps> = ({ metrics }) => {
  return (
    <Box>
      {/* Key Metrics Row */}
      <Box sx={{ 
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
        gap: 3,
        mb: 6
      }}>
        <MetricCard variant="primary">
          <MetricIcon sx={{ background: 'rgba(10, 182, 188, 0.2)' }}>
            <SecurityIcon sx={{ color: '#0AB6BC', fontSize: '1.5rem' }} />
          </MetricIcon>
          <MetricValue sx={{ color: '#0AB6BC' }}>
            {metrics.totalRepositories}
          </MetricValue>
          <MetricLabel>Connected Repositories</MetricLabel>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 1 }}>
            <TrendingUpIcon sx={{ fontSize: '1rem', color: '#4CAF50' }} />
            <Typography variant="caption" sx={{ color: '#4CAF50' }}>
              +2 this week
            </Typography>
          </Stack>
        </MetricCard>

        <MetricCard variant="secondary">
          <MetricIcon sx={{ background: 'rgba(4, 92, 67, 0.2)' }}>
            <CheckCircleIcon sx={{ color: '#045C43', fontSize: '1.5rem' }} />
          </MetricIcon>
          <MetricValue sx={{ color: '#045C43' }}>
            {metrics.activeMonitoring}
          </MetricValue>
          <MetricLabel>Active Monitoring</MetricLabel>
          <Typography variant="caption" sx={{ color: '#4CAF50', mt: 1 }}>
            All systems operational
          </Typography>
        </MetricCard>

        <MetricCard variant="accent">
          <MetricIcon sx={{ background: 'rgba(244, 67, 54, 0.2)' }}>
            <SecurityIcon sx={{ color: '#f44336', fontSize: '1.5rem' }} />
          </MetricIcon>
          <MetricValue sx={{ color: '#f44336' }}>
            {metrics.totalThreats}
          </MetricValue>
          <MetricLabel>Threats Detected</MetricLabel>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 1 }}>
            <TrendingUpIcon sx={{ fontSize: '1rem', color: '#f44336' }} />
            <Typography variant="caption" sx={{ color: '#f44336' }}>
              +1 today
            </Typography>
          </Stack>
        </MetricCard>

        <MetricCard variant="primary">
          <MetricIcon sx={{ background: 'rgba(76, 175, 80, 0.2)' }}>
            <SpeedIcon sx={{ color: '#4CAF50', fontSize: '1.5rem' }} />
          </MetricIcon>
          <MetricValue sx={{ color: '#4CAF50' }}>
            {metrics.avgResponseTime}s
          </MetricValue>
          <MetricLabel>Avg Response Time</MetricLabel>
          <Typography variant="caption" sx={{ color: '#4CAF50', mt: 1 }}>
            Within SLA targets
          </Typography>
        </MetricCard>
      </Box>

      {/* Charts Row */}
      <Box sx={{ 
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', lg: 'repeat(3, 1fr)' },
        gap: 3
      }}>
        {/* Pipeline Success Rate */}
        <MetricCard variant="primary">
          <Typography variant="h6" sx={{ color: '#F6F6F6', mb: 3, fontSize: { xs: '1.1rem', md: '1.25rem' } }}>
            Pipeline Success Rate
          </Typography>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={pipelineSuccessData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{ 
                  background: '#021B23', 
                  border: '1px solid rgba(10, 182, 188, 0.3)',
                  borderRadius: '8px',
                  color: '#F6F6F6'
                }} 
              />
              <Bar dataKey="success" fill="#4CAF50" radius={[4, 4, 0, 0]} />
              <Bar dataKey="failed" fill="#f44336" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </MetricCard>

        {/* Threat Detection Timeline */}
        <MetricCard variant="secondary">
          <Typography variant="h6" sx={{ color: '#F6F6F6', mb: 3, fontSize: { xs: '1.1rem', md: '1.25rem' } }}>
            Threat Detection Timeline
          </Typography>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={threatDetectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="time" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{ 
                  background: '#021B23', 
                  border: '1px solid rgba(4, 92, 67, 0.3)',
                  borderRadius: '8px',
                  color: '#F6F6F6'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="threats" 
                stroke="#f44336" 
                fill="rgba(244, 67, 54, 0.3)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </MetricCard>

        {/* Response Time Trend */}
        <MetricCard variant="accent">
          <Typography variant="h6" sx={{ color: '#F6F6F6', mb: 3, fontSize: { xs: '1.1rem', md: '1.25rem' } }}>
            Response Time Trend
          </Typography>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="time" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{ 
                  background: '#021B23', 
                  border: '1px solid rgba(246, 246, 246, 0.2)',
                  borderRadius: '8px',
                  color: '#F6F6F6'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="responseTime" 
                stroke="#0AB6BC" 
                strokeWidth={3}
                dot={{ fill: '#0AB6BC', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </MetricCard>
      </Box>
    </Box>
  );
};

export default DashboardMetrics;