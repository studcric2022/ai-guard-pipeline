import React, { useState } from 'react';
import {
  CardContent,
  Typography,
  Stack,
  Chip,
  Switch,
  IconButton,
  Menu,
  MenuItem,
  Box,
  LinearProgress
} from '@mui/material';
import { styled } from '@mui/material/styles';
import FolderIcon from '@mui/icons-material/Folder';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import GitHubIcon from '@mui/icons-material/GitHub';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import WarningIcon from '@mui/icons-material/Warning';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import DarkGlassCard from './DarkGlassCard';
import { PipelineStatus, ConnectionStatus, MonitoringStatus } from '../mockData';

const StatusChip = styled(Chip)<{ status: string }>(({ theme, status }) => {
  const getStatusColor = () => {
    switch (status) {
      case PipelineStatus.ACTIVE:
      case ConnectionStatus.CONNECTED:
        return { bg: 'rgba(76, 175, 80, 0.2)', border: 'rgba(76, 175, 80, 0.5)', color: '#4CAF50' };
      case PipelineStatus.ERROR:
      case ConnectionStatus.ERROR:
        return { bg: 'rgba(244, 67, 54, 0.2)', border: 'rgba(244, 67, 54, 0.5)', color: '#f44336' };
      case PipelineStatus.PENDING:
      case ConnectionStatus.CONNECTING:
        return { bg: 'rgba(255, 193, 7, 0.2)', border: 'rgba(255, 193, 7, 0.5)', color: '#FFC107' };
      default:
        return { bg: 'rgba(158, 158, 158, 0.2)', border: 'rgba(158, 158, 158, 0.5)', color: '#9E9E9E' };
    }
  };

  const colors = getStatusColor();
  return {
    backgroundColor: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.color,
    fontSize: '0.75rem',
    height: '24px'
  };
});

const MetricBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1.5),
  borderRadius: '8px',
  backgroundColor: 'rgba(10, 182, 188, 0.05)',
  border: '1px solid rgba(10, 182, 188, 0.15)',
  textAlign: 'center'
}));

interface Repository {
  id: string;
  name: string;
  fullName: string;
  provider: string;
  connectionStatus: string;
  monitoringStatus: string;
  pipelineStatus: string;
  lastActivity: string;
  totalPipelines: number;
  successRate: number;
  threatsDetected: number;
}

interface RepositoryCardProps {
  repository: Repository;
  onToggleMonitoring?: (id: string, enabled: boolean) => void;
  onViewDetails?: (id: string) => void;
  onConfigure?: (id: string) => void;
  onDisconnect?: (id: string) => void;
}

const RepositoryCard: React.FC<RepositoryCardProps> = ({
  repository,
  onToggleMonitoring,
  onViewDetails,
  onConfigure,
  onDisconnect
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleToggleMonitoring = (event: React.ChangeEvent<HTMLInputElement>) => {
    onToggleMonitoring?.(repository.id, event.target.checked);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case PipelineStatus.ACTIVE:
        return <CheckCircleIcon sx={{ fontSize: '1rem' }} />;
      case PipelineStatus.ERROR:
        return <ErrorIcon sx={{ fontSize: '1rem' }} />;
      case PipelineStatus.PENDING:
        return <WarningIcon sx={{ fontSize: '1rem' }} />;
      default:
        return <PauseCircleIcon sx={{ fontSize: '1rem' }} />;
    }
  };

  const formatLastActivity = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  return (
    <DarkGlassCard variant="primary" glowEffect={true} sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 3 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <FolderIcon sx={{ color: '#0AB6BC', fontSize: '1.5rem' }} />
            <Stack>
              <Typography variant="h6" className="font-semibold" sx={{ color: '#F6F6F6' }}>
                {repository.name}
              </Typography>
              <Stack direction="row" alignItems="center" spacing={1}>
                <GitHubIcon sx={{ fontSize: '0.875rem', color: '#B0BEC5' }} />
                <Typography variant="caption" sx={{ color: '#B0BEC5' }}>
                  {repository.fullName}
                </Typography>
              </Stack>
            </Stack>
          </Stack>
          
          <IconButton
            size="small"
            onClick={handleMenuOpen}
            sx={{ color: '#B0BEC5' }}
          >
            <MoreVertIcon />
          </IconButton>
        </Stack>

        {/* Status Chips */}
        <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap', gap: 1 }}>
          <StatusChip
            status={repository.connectionStatus}
            label={repository.connectionStatus}
            size="small"
            icon={getStatusIcon(repository.connectionStatus)}
          />
          <StatusChip
            status={repository.pipelineStatus}
            label={`Pipeline ${repository.pipelineStatus}`}
            size="small"
          />
        </Stack>

        {/* Monitoring Toggle */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="body2" sx={{ color: '#B0BEC5' }}>
            Security Monitoring
          </Typography>
          <Switch
            checked={repository.monitoringStatus === MonitoringStatus.ENABLED}
            onChange={handleToggleMonitoring}
            sx={{
              '& .MuiSwitch-switchBase.Mui-checked': {
                color: '#0AB6BC',
              },
              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                backgroundColor: '#0AB6BC',
              },
            }}
          />
        </Stack>

        {/* Metrics */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
          <MetricBox sx={{ flex: 1 }}>
            <Typography variant="h6" className="font-bold" sx={{ color: '#0AB6BC' }}>
              {repository.totalPipelines}
            </Typography>
            <Typography variant="caption" sx={{ color: '#B0BEC5' }}>
              Pipelines
            </Typography>
          </MetricBox>
          
          <MetricBox sx={{ flex: 1 }}>
            <Typography variant="h6" className="font-bold" sx={{ color: '#4CAF50' }}>
              {repository.successRate}%
            </Typography>
            <Typography variant="caption" sx={{ color: '#B0BEC5' }}>
              Success
            </Typography>
          </MetricBox>
          
          <MetricBox sx={{ flex: 1 }}>
            <Typography variant="h6" className="font-bold" sx={{ 
              color: repository.threatsDetected > 0 ? '#f44336' : '#4CAF50' 
            }}>
              {repository.threatsDetected}
            </Typography>
            <Typography variant="caption" sx={{ color: '#B0BEC5' }}>
              Threats
            </Typography>
          </MetricBox>
        </Stack>

        {/* Success Rate Progress */}
        <Box sx={{ mb: 2, flexGrow: 1 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
            <Typography variant="caption" sx={{ color: '#B0BEC5' }}>
              Success Rate
            </Typography>
            <Typography variant="caption" sx={{ color: '#4CAF50' }}>
              {repository.successRate}%
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={repository.successRate}
            sx={{
              backgroundColor: 'rgba(76, 175, 80, 0.1)',
              '& .MuiLinearProgress-bar': {
                backgroundColor: '#4CAF50'
              }
            }}
          />
        </Box>

        {/* Last Activity */}
        <Typography variant="caption" sx={{ color: '#78909C' }}>
          Last activity: {formatLastActivity(repository.lastActivity)}
        </Typography>

        {/* Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            sx: {
              backgroundColor: 'rgba(2, 27, 35, 0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(10, 182, 188, 0.2)',
            }
          }}
        >
          <MenuItem onClick={() => { onViewDetails?.(repository.id); handleMenuClose(); }} sx={{ color: '#F6F6F6' }}>
            View Details
          </MenuItem>
          <MenuItem onClick={() => { onConfigure?.(repository.id); handleMenuClose(); }} sx={{ color: '#F6F6F6' }}>
            Configure
          </MenuItem>
          <MenuItem onClick={() => { onDisconnect?.(repository.id); handleMenuClose(); }} sx={{ color: '#f44336' }}>
            Disconnect
          </MenuItem>
        </Menu>
      </CardContent>
    </DarkGlassCard>
  );
};

export default RepositoryCard;