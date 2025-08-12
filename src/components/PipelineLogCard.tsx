import React from 'react';
import { CardContent, Typography, Stack, Chip, IconButton, Box, LinearProgress } from '@mui/material';
import { styled } from '@mui/material/styles';
import BuildIcon from '@mui/icons-material/Build';
import TestTubeIcon from '@mui/icons-material/Science';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import MonitorIcon from '@mui/icons-material/Monitor';
import DownloadIcon from '@mui/icons-material/Download';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import WarningIcon from '@mui/icons-material/Warning';
import DarkGlassCard from './DarkGlassCard';
import { LogType } from '../mockData';

const StatusChip = styled(Chip)<{ status: string }>(({ theme, status }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'success':
        return { bg: 'rgba(76, 175, 80, 0.2)', border: 'rgba(76, 175, 80, 0.5)', color: '#4CAF50' };
      case 'error':
        return { bg: 'rgba(244, 67, 54, 0.2)', border: 'rgba(244, 67, 54, 0.5)', color: '#f44336' };
      case 'warning':
        return { bg: 'rgba(255, 152, 0, 0.2)', border: 'rgba(255, 152, 0, 0.5)', color: '#ff9800' };
      default:
        return { bg: 'rgba(158, 158, 158, 0.2)', border: 'rgba(158, 158, 158, 0.5)', color: '#9e9e9e' };
    }
  };

  const colors = getStatusColor();
  return {
    backgroundColor: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.color,
    fontSize: '0.75rem',
    fontWeight: 600
  };
});

const MetricBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1),
  borderRadius: '6px',
  backgroundColor: 'rgba(10, 182, 188, 0.05)',
  border: '1px solid rgba(10, 182, 188, 0.15)',
  textAlign: 'center',
  minWidth: '60px'
}));

interface PipelineLog {
  id: string;
  repositoryId: string;
  pipelineName: string;
  logType: string;
  timestamp: string;
  duration: number;
  status: string;
  logSize: number;
  featuresExtracted: number;
  anomaliesDetected: number;
}

interface PipelineLogCardProps {
  log: PipelineLog;
  repositoryName?: string;
  onViewDetails?: (logId: string) => void;
  onDownload?: (logId: string) => void;
}

const PipelineLogCard: React.FC<PipelineLogCardProps> = ({
  log,
  repositoryName,
  onViewDetails,
  onDownload
}) => {
  const getLogTypeIcon = (logType: string) => {
    switch (logType) {
      case LogType.BUILD:
        return <BuildIcon sx={{ fontSize: '1.25rem' }} />;
      case LogType.TEST:
        return <TestTubeIcon sx={{ fontSize: '1.25rem' }} />;
      case LogType.DEPLOY:
        return <RocketLaunchIcon sx={{ fontSize: '1.25rem' }} />;
      case LogType.MONITOR:
        return <MonitorIcon sx={{ fontSize: '1.25rem' }} />;
      default:
        return <BuildIcon sx={{ fontSize: '1.25rem' }} />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircleIcon sx={{ fontSize: '1rem' }} />;
      case 'error':
        return <ErrorIcon sx={{ fontSize: '1rem' }} />;
      case 'warning':
        return <WarningIcon sx={{ fontSize: '1rem' }} />;
      default:
        return <CheckCircleIcon sx={{ fontSize: '1rem' }} />;
    }
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const formatFileSize = (bytes: number) => {
    const units = ['B', 'KB', 'MB', 'GB'];
    let size = bytes;
    let unitIndex = 0;
    
    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024;
      unitIndex++;
    }
    
    return `${size.toFixed(1)} ${units[unitIndex]}`;
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getExtractionProgress = () => {
    // Simulate extraction progress based on features extracted
    return Math.min((log.featuresExtracted / 200) * 100, 100);
  };

  return (
    <DarkGlassCard variant="primary" glowEffect={true} sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ color: '#0AB6BC' }}>
              {getLogTypeIcon(log.logType)}
            </Box>
            <Stack>
              <Typography variant="h6" className="font-semibold" sx={{ color: '#F6F6F6' }}>
                {log.pipelineName}
              </Typography>
              <Typography variant="caption" sx={{ color: '#B0BEC5' }}>
                {repositoryName || log.repositoryId} • {log.logType.toUpperCase()}
              </Typography>
            </Stack>
          </Stack>
          
          <Stack direction="row" alignItems="center" spacing={1}>
            <StatusChip
              status={log.status}
              label={log.status.toUpperCase()}
              size="small"
              icon={getStatusIcon(log.status)}
            />
          </Stack>
        </Stack>

        {/* Metrics Row */}
        <Stack direction="row" spacing={2} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
          <MetricBox>
            <Typography variant="caption" sx={{ color: '#B0BEC5' }}>
              Duration
            </Typography>
            <Typography variant="body2" className="font-semibold" sx={{ color: '#F6F6F6' }}>
              {formatDuration(log.duration)}
            </Typography>
          </MetricBox>
          
          <MetricBox>
            <Typography variant="caption" sx={{ color: '#B0BEC5' }}>
              Log Size
            </Typography>
            <Typography variant="body2" className="font-semibold" sx={{ color: '#F6F6F6' }}>
              {formatFileSize(log.logSize)}
            </Typography>
          </MetricBox>
          
          <MetricBox>
            <Typography variant="caption" sx={{ color: '#B0BEC5' }}>
              Features
            </Typography>
            <Typography variant="body2" className="font-semibold" sx={{ color: '#0AB6BC' }}>
              {log.featuresExtracted}
            </Typography>
          </MetricBox>
          
          <MetricBox>
            <Typography variant="caption" sx={{ color: '#B0BEC5' }}>
              Anomalies
            </Typography>
            <Typography variant="body2" className="font-semibold" sx={{ 
              color: log.anomaliesDetected > 0 ? '#f44336' : '#4CAF50' 
            }}>
              {log.anomaliesDetected}
            </Typography>
          </MetricBox>
        </Stack>

        {/* Feature Extraction Progress */}
        <Box sx={{ mb: 2, flexGrow: 1 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
            <Typography variant="caption" sx={{ color: '#B0BEC5' }}>
              Feature Extraction
            </Typography>
            <Typography variant="caption" sx={{ color: '#0AB6BC' }}>
              {getExtractionProgress().toFixed(0)}%
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={getExtractionProgress()}
            sx={{
              backgroundColor: 'rgba(10, 182, 188, 0.1)',
              '& .MuiLinearProgress-bar': {
                backgroundColor: '#0AB6BC'
              }
            }}
          />
        </Box>

        {/* Footer */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="caption" sx={{ color: '#78909C' }}>
            {formatTimestamp(log.timestamp)}
          </Typography>
          
          <Stack direction="row" spacing={1}>
            <IconButton
              size="small"
              onClick={() => onViewDetails?.(log.id)}
              sx={{ color: '#B0BEC5' }}
            >
              <VisibilityIcon sx={{ fontSize: '1rem' }} />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => onDownload?.(log.id)}
              sx={{ color: '#B0BEC5' }}
            >
              <DownloadIcon sx={{ fontSize: '1rem' }} />
            </IconButton>
          </Stack>
        </Stack>
      </CardContent>
    </DarkGlassCard>
  );
};

export default PipelineLogCard;