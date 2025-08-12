import React from 'react';
import { CardContent, Typography, Stack, Chip, IconButton, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';
import ReportIcon from '@mui/icons-material/Report';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { AlertSeverity } from '@/mockData';
import DarkGlassCard from '@/components/DarkGlassCard';

const SeverityChip = styled(Chip)<{ severity: string }>(({ theme, severity }) => {
  const getSeverityColor = () => {
    switch (severity) {
      case AlertSeverity.CRITICAL:
        return { bg: 'rgba(211, 47, 47, 0.2)', border: 'rgba(211, 47, 47, 0.5)', color: '#d32f2f' };
      case AlertSeverity.HIGH:
        return { bg: 'rgba(244, 67, 54, 0.2)', border: 'rgba(244, 67, 54, 0.5)', color: '#f44336' };
      case AlertSeverity.MEDIUM:
        return { bg: 'rgba(255, 152, 0, 0.2)', border: 'rgba(255, 152, 0, 0.5)', color: '#ff9800' };
      case AlertSeverity.LOW:
        return { bg: 'rgba(33, 150, 243, 0.2)', border: 'rgba(33, 150, 243, 0.5)', color: '#2196f3' };
      default:
        return { bg: 'rgba(158, 158, 158, 0.2)', border: 'rgba(158, 158, 158, 0.5)', color: '#9e9e9e' };
    }
  };

  const colors = getSeverityColor();
  return {
    backgroundColor: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.color,
    fontSize: '0.75rem',
    fontWeight: 600
  };
});

const ConfidenceBar = styled(Box)<{ confidence: number }>(({ theme, confidence }) => ({
  width: '100%',
  height: '4px',
  backgroundColor: 'rgba(10, 182, 188, 0.1)',
  borderRadius: '2px',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    top: 0,
    height: '100%',
    width: `${confidence}%`,
    backgroundColor: confidence >= 90 ? '#4CAF50' : confidence >= 70 ? '#FF9800' : '#f44336',
    borderRadius: '2px',
    transition: 'width 0.3s ease'
  }
}));

interface SecurityAlert {
  id: string;
  repositoryId: string;
  pipelineName: string;
  severity: string;
  title: string;
  description: string;
  timestamp: string;
  confidence: number;
}

interface SecurityAlertCardProps {
  alert: SecurityAlert;
  repositoryName?: string;
  onViewDetails?: (alertId: string) => void;
}

const SecurityAlertCard: React.FC<SecurityAlertCardProps> = ({
  alert,
  repositoryName,
  onViewDetails
}) => {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case AlertSeverity.CRITICAL:
        return <ReportIcon sx={{ fontSize: '1.25rem' }} />;
      case AlertSeverity.HIGH:
        return <ErrorIcon sx={{ fontSize: '1.25rem' }} />;
      case AlertSeverity.MEDIUM:
        return <WarningIcon sx={{ fontSize: '1.25rem' }} />;
      case AlertSeverity.LOW:
        return <InfoIcon sx={{ fontSize: '1.25rem' }} />;
      default:
        return <InfoIcon sx={{ fontSize: '1.25rem' }} />;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  const getCardVariant = (severity: string) => {
    switch (severity) {
      case AlertSeverity.CRITICAL:
      case AlertSeverity.HIGH:
        return 'accent';
      case AlertSeverity.MEDIUM:
        return 'primary';
      default:
        return 'secondary';
    }
  };

  return (
    <DarkGlassCard variant={getCardVariant(alert.severity)} glowEffect={true} sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ 
              color: alert.severity === AlertSeverity.CRITICAL || alert.severity === AlertSeverity.HIGH 
                ? '#f44336' : alert.severity === AlertSeverity.MEDIUM ? '#ff9800' : '#2196f3' 
            }}>
              {getSeverityIcon(alert.severity)}
            </Box>
            <SeverityChip
              severity={alert.severity}
              label={alert.severity.toUpperCase()}
              size="small"
            />
          </Stack>
          
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="caption" sx={{ color: '#78909C' }}>
              {formatTimestamp(alert.timestamp)}
            </Typography>
            <IconButton
              size="small"
              onClick={() => onViewDetails?.(alert.id)}
              sx={{ color: '#B0BEC5' }}
            >
              <VisibilityIcon sx={{ fontSize: '1rem' }} />
            </IconButton>
          </Stack>
        </Stack>

        {/* Alert Content */}
        <Typography variant="h6" sx={{ color: '#F6F6F6', fontWeight: 600, mb: 1.5, fontSize: { xs: '1.1rem', md: '1.25rem' } }}>
          {alert.title}
        </Typography>
        
        <Typography variant="body2" sx={{ color: '#B0BEC5', lineHeight: 1.5, mb: 2, flexGrow: 1 }}>
          {alert.description}
        </Typography>

        {/* Repository and Pipeline Info */}
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <Box>
            <Typography variant="caption" sx={{ color: '#78909C' }}>
              Repository
            </Typography>
            <Typography variant="body2" sx={{ color: '#0AB6BC', fontWeight: 500 }}>
              {repositoryName || alert.repositoryId}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: '#78909C' }}>
              Pipeline
            </Typography>
            <Typography variant="body2" sx={{ color: '#F6F6F6' }}>
              {alert.pipelineName}
            </Typography>
          </Box>
        </Stack>

        {/* Confidence Score */}
        <Box>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
            <Typography variant="caption" sx={{ color: '#78909C' }}>
              Confidence Score
            </Typography>
            <Typography variant="caption" sx={{ 
              color: alert.confidence >= 90 ? '#4CAF50' : alert.confidence >= 70 ? '#FF9800' : '#f44336',
              fontWeight: 600
            }}>
              {alert.confidence}%
            </Typography>
          </Stack>
          <ConfidenceBar confidence={alert.confidence} />
        </Box>
      </CardContent>
    </DarkGlassCard>
  );
};

export default SecurityAlertCard;