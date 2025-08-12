import React from 'react';
import { Box, Typography, Stack, Paper, Chip, Alert, Badge, Card, CardContent } from '@mui/material';
import { styled } from '@mui/material/styles';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SecurityIcon from '@mui/icons-material/Security';
import WarningIcon from '@mui/icons-material/Warning';
import GradientSpotlight from '@/components/GradientSpotlight';

const SectionContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(10, 0),
  background: '#000000',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(2, 27, 35, 0.8) 0%, rgba(10, 182, 188, 0.06) 50%, rgba(4, 92, 67, 0.04) 100%)',
    zIndex: 0
  }
}));

const DashboardContainer = styled(Paper)(({ theme }) => ({
  background: 'rgba(2, 27, 35, 0.9)',
  borderRadius: '20px',
  padding: theme.spacing(4),
  position: 'relative',
  overflow: 'hidden',
  border: '1px solid rgba(10, 182, 188, 0.3)',
  boxShadow: '0 25px 50px rgba(10, 182, 188, 0.2)',
  backdropFilter: 'blur(20px)'
}));

const MetricCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '12px',
  padding: theme.spacing(2),
  color: 'white',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.08)',
    transform: 'translateY(-2px)'
  },
  '@keyframes pulse': {
    '0%, 100%': {
      opacity: 1,
      transform: 'scale(1)'
    },
    '50%': {
      opacity: 0.7,
      transform: 'scale(1.1)'
    }
  }
}));

const SlackAlert = styled(Alert)(({ theme }) => ({
  background: 'rgba(76, 175, 80, 0.1)',
  border: '1px solid rgba(76, 175, 80, 0.3)',
  borderRadius: '12px',
  '& .MuiAlert-icon': {
    color: theme.palette.success.main
  }
}));

// Mock data for charts
const anomalyData = [
  { time: '00:00', normal: 45, anomalies: 2, severity: 1 },
  { time: '04:00', normal: 52, anomalies: 1, severity: 0.5 },
  { time: '08:00', normal: 78, anomalies: 5, severity: 2.5 },
  { time: '12:00', normal: 95, anomalies: 8, severity: 4 },
  { time: '16:00', normal: 87, anomalies: 12, severity: 6 },
  { time: '20:00', normal: 65, anomalies: 3, severity: 1.5 }
];

const pipelineData = [
  { name: 'Build', success: 95, failed: 5, duration: 120 },
  { name: 'Test', success: 88, failed: 12, duration: 180 },
  { name: 'Deploy', success: 92, failed: 8, duration: 90 },
  { name: 'Monitor', success: 97, failed: 3, duration: 60 }
];

const DashboardSection: React.FC = () => {
  return (
    <SectionContainer>
      {/* Gradient spotlights for dashboard ambiance */}
      <GradientSpotlight 
        variant="primary" 
        size="large" 
        position={{ top: '20%', right: '15%' }}
        opacity={0.1}
      />
      <GradientSpotlight 
        variant="accent" 
        size="medium" 
        position={{ bottom: '25%', left: '10%' }}
        opacity={0.08}
      />

      <Stack className="px-4 max-w-7xl mx-auto" spacing={6} sx={{ position: 'relative', zIndex: 1 }}>
        <Stack alignItems="center" spacing={2} className="text-center">
          <Typography 
            variant="h2" 
            sx={{ 
              fontSize: { xs: '2rem', md: '2.5rem' },
              background: 'linear-gradient(45deg, #F6F6F6, #0AB6BC)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 600
            }}
          >
            Live Dashboard Preview
          </Typography>
          <Typography 
            variant="h6" 
            className="max-w-3xl"
            sx={{ color: '#B0BEC5' }}
          >
            Real-time monitoring dashboard with Grafana-style visualizations and instant Slack alerts
          </Typography>
        </Stack>

        <DashboardContainer elevation={5}>
          {/* Dashboard Header */}
          <Stack direction="row" justifyContent="space-between" alignItems="center" className="mb-6">
            <Typography variant="h5" className="text-white font-semibold">
              AI Security Dashboard
            </Typography>
            <Stack direction="row" spacing={1}>
              <Chip 
                icon={<SecurityIcon />} 
                label="Active" 
                size="small" 
                sx={{ 
                  background: 'rgba(76, 175, 80, 0.2)', 
                  color: '#4CAF50',
                  border: '1px solid rgba(76, 175, 80, 0.3)'
                }} 
              />
              <Chip 
                label="Live" 
                size="small" 
                sx={{ 
                  background: 'rgba(255, 193, 7, 0.2)', 
                  color: '#FFC107',
                  border: '1px solid rgba(255, 193, 7, 0.3)'
                }} 
              />
            </Stack>
          </Stack>

          {/* Metrics Row */}
          <Box className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <MetricCard>
              <Stack spacing={1}>
                <Typography variant="body2" className="text-gray-400">
                  Threats Detected
                </Typography>
                <Typography variant="h4" className="text-red-400 font-bold">
                  23
                </Typography>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <TrendingUpIcon sx={{ fontSize: '1rem', color: '#f44336' }} />
                  <Typography variant="caption" className="text-red-400">
                    +15% from yesterday
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>

            <MetricCard>
              <Stack spacing={1}>
                <Typography variant="body2" className="text-gray-400">
                  Pipelines Monitored
                </Typography>
                <Typography variant="h4" className="text-blue-400 font-bold">
                  156
                </Typography>
                <Typography variant="caption" className="text-green-400">
                  All systems operational
                </Typography>
              </Stack>
            </MetricCard>

            <MetricCard>
              <Stack spacing={1}>
                <Typography variant="body2" className="text-gray-400">
                  Avg Response Time
                </Typography>
                <Typography variant="h4" className="text-green-400 font-bold">
                  1.2s
                </Typography>
                <Typography variant="caption" className="text-green-400">
                  Within SLA targets
                </Typography>
              </Stack>
            </MetricCard>

            <MetricCard>
              <Stack spacing={1}>
                <Typography variant="body2" className="text-gray-400">
                  False Positives
                </Typography>
                <Typography variant="h4" className="text-purple-400 font-bold">
                  2.1%
                </Typography>
                <Typography variant="caption" className="text-green-400">
                  20% better than LSTM
                </Typography>
              </Stack>
            </MetricCard>
          </Box>

          {/* Charts Row */}
          <Box className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Anomaly Detection Chart */}
            <MetricCard sx={{ p: 3 }}>
              <Typography variant="h6" className="text-white mb-3">
                Anomaly Detection Timeline
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={anomalyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="time" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip 
                    contentStyle={{ 
                      background: '#2a2a2a', 
                      border: '1px solid #444',
                      borderRadius: '8px',
                      color: 'white'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="normal" 
                    stackId="1" 
                    stroke="#4CAF50" 
                    fill="rgba(76, 175, 80, 0.3)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="anomalies" 
                    stackId="2" 
                    stroke="#f44336" 
                    fill="rgba(244, 67, 54, 0.3)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </MetricCard>

            {/* Pipeline Success Rate */}
            <MetricCard sx={{ p: 3 }}>
              <Typography variant="h6" className="text-white mb-3">
                Pipeline Success Rates
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={pipelineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip 
                    contentStyle={{ 
                      background: '#2a2a2a', 
                      border: '1px solid #444',
                      borderRadius: '8px',
                      color: 'white'
                    }} 
                  />
                  <Bar dataKey="success" fill="#4CAF50" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="failed" fill="#f44336" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </MetricCard>
          </Box>

          {/* Recent Alerts */}
          <MetricCard sx={{ p: 3 }}>
            <Typography variant="h6" className="text-white mb-3">
              Recent Security Alerts
            </Typography>
            <Stack spacing={2}>
              <Box className="flex items-center justify-between p-3 bg-red-900/20 border border-red-500/30 rounded-lg">
                <Stack direction="row" alignItems="center" spacing={2}>
                  <WarningIcon sx={{ color: '#f44336' }} />
                  <Stack>
                    <Typography variant="body2" className="text-white font-semibold">
                      Suspicious script execution detected
                    </Typography>
                    <Typography variant="caption" className="text-gray-400">
                      Repository: frontend-app • Pipeline: deploy-production
                    </Typography>
                  </Stack>
                </Stack>
                <Typography variant="caption" className="text-gray-400">
                  2 min ago
                </Typography>
              </Box>
              
              <Box className="flex items-center justify-between p-3 bg-yellow-900/20 border border-yellow-500/30 rounded-lg">
                <Stack direction="row" alignItems="center" spacing={2}>
                  <SecurityIcon sx={{ color: '#FFC107' }} />
                  <Stack>
                    <Typography variant="body2" className="text-white font-semibold">
                      Unusual network activity in CI environment
                    </Typography>
                    <Typography variant="caption" className="text-gray-400">
                      Repository: backend-api • Pipeline: test-suite
                    </Typography>
                  </Stack>
                </Stack>
                <Typography variant="caption" className="text-gray-400">
                  5 min ago
                </Typography>
              </Box>
            </Stack>
          </MetricCard>
        </DashboardContainer>

        {/* Slack Integration Preview */}
        <Box className="max-w-md mx-auto">
          <SlackAlert 
            severity="success" 
            icon={<SecurityIcon />}
            sx={{ 
              background: 'rgba(76, 175, 80, 0.1)',
              border: '1px solid rgba(76, 175, 80, 0.3)'
            }}
          >
            
            <Typography variant="body2" className="font-semibold">
              🔒 Security Alert - Threat Detected
            </Typography>
            <Typography variant="caption" className="block mt-1">
              Anomalous behavior detected in production pipeline. 
              <br />
              <strong>Confidence:</strong> 94% • <strong>Severity:</strong> High
              <br />
              <em>View details in dashboard →</em>
            </Typography>
          </SlackAlert>
        </Box>
        {/* Feature Cards Grid */}
        <Box sx={{ 
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 4
        }}>
          <MetricCard>
            <Stack spacing={2}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box sx={{ 
                  width: 12, 
                  height: 12, 
                  backgroundColor: '#0AB6BC', 
                  borderRadius: '50%',
                  animation: 'pulse 2s infinite'
                }} />
                <Typography variant="h6" sx={{ color: '#F6F6F6', fontWeight: 600 }}>
                  Live Monitoring
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: '#B0BEC5' }}>
                Real-time anomaly detection with interactive charts and metrics
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Chip label="Grafana" size="small" sx={{ backgroundColor: 'rgba(10, 182, 188, 0.2)', color: '#0AB6BC' }} />
                <Chip label="ELK Stack" size="small" sx={{ backgroundColor: 'rgba(10, 182, 188, 0.2)', color: '#0AB6BC' }} />
              </Stack>
            </Stack>
          </MetricCard>
          
          <MetricCard>
            <Stack spacing={2}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box sx={{ 
                  width: 12, 
                  height: 12, 
                  backgroundColor: '#F6F6F6', 
                  borderRadius: '50%',
                  animation: 'pulse 2s infinite'
                }} />
                <Typography variant="h6" sx={{ color: '#F6F6F6', fontWeight: 600 }}>
                  Smart Alerts
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: '#B0BEC5' }}>
                Intelligent notifications via Slack, email, and in-app alerts
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Chip label="Slack" size="small" sx={{ backgroundColor: 'rgba(10, 182, 188, 0.2)', color: '#0AB6BC' }} />
                <Chip label="Email" size="small" sx={{ backgroundColor: 'rgba(10, 182, 188, 0.2)', color: '#0AB6BC' }} />
              </Stack>
            </Stack>
          </MetricCard>
          
          <MetricCard>
            <Stack spacing={2}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box sx={{ 
                  width: 12, 
                  height: 12, 
                  backgroundColor: '#045C43', 
                  borderRadius: '50%',
                  animation: 'pulse 2s infinite'
                }} />
                <Typography variant="h6" sx={{ color: '#F6F6F6', fontWeight: 600 }}>
                  Analytics
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: '#B0BEC5' }}>
                Deep insights into pipeline performance and security trends
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Chip label="Trends" size="small" sx={{ backgroundColor: 'rgba(10, 182, 188, 0.2)', color: '#0AB6BC' }} />
                <Chip label="Reports" size="small" sx={{ backgroundColor: 'rgba(10, 182, 188, 0.2)', color: '#0AB6BC' }} />
              </Stack>
            </Stack>
          </MetricCard>
        </Box>
      </Stack>
    </SectionContainer>
  );
};

export default DashboardSection;