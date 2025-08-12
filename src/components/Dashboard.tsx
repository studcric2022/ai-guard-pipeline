import React, { useState } from 'react';
import { Box, Typography, Stack, Button, Tabs, Tab, TextField, InputAdornment } from '@mui/material';
import { styled } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import GradientSpotlight from '@/components/GradientSpotlight';
import DashboardMetrics from '@/components/DashboardMetrics';
import RepositoryCard from '@/components/RepositoryCard';
import SecurityAlertCard from '@/components/SecurityAlertCard';
import PipelineLogCard from '@/components/PipelineLogCard';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/components/AuthProvider';
import { mockStore, mockQuery } from '@/mockData';

const DashboardContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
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
    background: 'linear-gradient(135deg, rgba(2, 27, 35, 0.8) 0%, rgba(10, 182, 188, 0.04) 50%, rgba(4, 92, 67, 0.06) 100%)',
    zIndex: 0
  }
}));

const ContentContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  zIndex: 1,
  padding: theme.spacing(3),
  maxWidth: '1400px',
  margin: '0 auto',
  width: '100%',
  boxSizing: 'border-box'
}));

const SectionHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3)
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  '& .MuiTabs-indicator': {
    backgroundColor: theme.palette.primary.main,
    height: '3px',
    borderRadius: '2px'
  },
  '& .MuiTab-root': {
    color: '#B0BEC5',
    textTransform: 'none',
    fontSize: '1rem',
    fontWeight: 500,
    '&.Mui-selected': {
      color: theme.palette.primary.main
    }
  }
}));

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(10, 182, 188, 0.05)',
    border: '1px solid rgba(10, 182, 188, 0.2)',
    '& fieldset': {
      border: 'none'
    },
    '&:hover': {
      backgroundColor: 'rgba(10, 182, 188, 0.08)',
      border: '1px solid rgba(10, 182, 188, 0.3)'
    },
    '&.Mui-focused': {
      backgroundColor: 'rgba(10, 182, 188, 0.08)',
      border: '1px solid rgba(10, 182, 188, 0.4)'
    }
  },
  '& .MuiInputBase-input': {
    color: '#F6F6F6'
  }
}));

interface DashboardProps {
  currentTab?: number;
  onTabChange?: (tab: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  currentTab = 0,
  onTabChange
}) => {
  const { user, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState(currentTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'repositories' | 'logs' | 'settings'>('dashboard');

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    onTabChange?.(newValue);
  };

  const handlePageChange = (page: string) => {
    setCurrentPage(page as 'dashboard' | 'repositories' | 'logs' | 'settings');
  };

  const handleConnectRepository = () => {
    // Handle repository connection
    console.log('Connect new repository');
  };

  const handleToggleMonitoring = (repoId: string, enabled: boolean) => {
    console.log(`Toggle monitoring for ${repoId}: ${enabled}`);
  };

  const handleViewRepositoryDetails = (repoId: string) => {
    console.log(`View details for repository: ${repoId}`);
  };

  const handleViewAlertDetails = (alertId: string) => {
    console.log(`View alert details: ${alertId}`);
  };

  const handleViewLogDetails = (logId: string) => {
    console.log(`View log details: ${logId}`);
  };

  const filteredRepositories = mockStore.repositories.filter(repo =>
    repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    repo.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Navbar 
        currentPage={currentPage}
        onPageChange={handlePageChange}
        isAuthenticated={!!user}
        onSignOut={signOut}
      />
      <DashboardContainer>
      {/* Gradient spotlights for ambiance */}
      <GradientSpotlight 
        variant="primary" 
        size="large" 
        position={{ top: '10%', left: '20%' }}
        opacity={0.08}
      />
      <GradientSpotlight 
        variant="secondary" 
        size="medium" 
        position={{ top: '60%', right: '15%' }}
        opacity={0.06}
      />
      <GradientSpotlight 
        variant="accent" 
        size="large" 
        position={{ bottom: '20%', left: '70%' }}
        opacity={0.05}
      />

      <ContentContainer>
        {/* Dashboard Header */}
        <SectionHeader>
          <Stack 
            direction={{ xs: 'column', md: 'row' }} 
            justifyContent="space-between" 
            alignItems={{ xs: 'flex-start', md: 'center' }} 
            spacing={3}
            sx={{ mb: 4 }}
          >
            <Stack spacing={1}>
              <Typography 
                variant="h3" 
                sx={{
                  background: 'linear-gradient(45deg, #F6F6F6, #0AB6BC)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: 700,
                  fontSize: { xs: '2rem', md: '3rem' }
                }}
              >
                Security Dashboard
              </Typography>
              <Typography variant="h6" sx={{ color: '#B0BEC5', fontSize: { xs: '1rem', md: '1.25rem' } }}>
                Monitor your repositories and CI/CD pipelines in real-time
              </Typography>
            </Stack>
            
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ width: { xs: '100%', md: 'auto' } }}>
              <Button
                variant="outlined"
                startIcon={<RefreshIcon />}
                sx={{
                  borderColor: 'rgba(10, 182, 188, 0.3)',
                  color: '#0AB6BC',
                  minWidth: '120px',
                  '&:hover': {
                    borderColor: 'rgba(10, 182, 188, 0.5)',
                    backgroundColor: 'rgba(10, 182, 188, 0.1)'
                  }
                }}
              >
                Refresh
              </Button>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleConnectRepository}
                sx={{
                  background: 'linear-gradient(45deg, #0AB6BC, #045C43)',
                  minWidth: '180px',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #078B8F, #033D2E)'
                  }
                }}
              >
                Connect Repository
              </Button>
            </Stack>
          </Stack>

          {/* Dashboard Metrics */}
          <DashboardMetrics metrics={mockStore.dashboardMetrics} />
        </SectionHeader>

        {/* Content Tabs */}
        <Box sx={{ mb: 6, borderBottom: '1px solid rgba(10, 182, 188, 0.1)' }}>
          <StyledTabs 
            value={activeTab} 
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
          >
            <Tab label="Overview" />
            <Tab label="Repositories" />
            <Tab label="Security Alerts" />
            <Tab label="Pipeline Logs" />
          </StyledTabs>
        </Box>

        {/* Tab Content */}
        {activeTab === 0 && (
          <Stack spacing={6}>
            {/* Recent Repositories */}
            <Box>
              <Typography variant="h5" sx={{ color: '#F6F6F6', mb: 3, fontSize: { xs: '1.25rem', md: '1.5rem' } }}>
                Connected Repositories
              </Typography>
              <Box sx={{ 
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
                gap: 3
              }}>
                {mockStore.repositories.slice(0, 3).map((repo) => (
                  <RepositoryCard
                    key={repo.id}
                    repository={repo}
                    onToggleMonitoring={handleToggleMonitoring}
                    onViewDetails={handleViewRepositoryDetails}
                  />
                ))}
              </Box>
            </Box>

            {/* Recent Alerts */}
            <Box>
              <Typography variant="h5" sx={{ color: '#F6F6F6', mb: 3, fontSize: { xs: '1.25rem', md: '1.5rem' } }}>
                Recent Security Alerts
              </Typography>
              <Box sx={{ 
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
                gap: 3
              }}>
                {mockQuery.recentAlerts.slice(0, 4).map((alert) => (
                  <SecurityAlertCard
                    key={alert.id}
                    alert={alert}
                    repositoryName={mockStore.repositories.find(r => r.id === alert.repositoryId)?.name}
                    onViewDetails={handleViewAlertDetails}
                  />
                ))}
              </Box>
            </Box>
          </Stack>
        )}

        {activeTab === 1 && (
          <Box>
            {/* Search and Filter */}
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={2} 
              sx={{ mb: 4 }}
            >
              <SearchField
                placeholder="Search repositories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#B0BEC5' }} />
                    </InputAdornment>
                  )
                }}
                sx={{ 
                  flexGrow: 1, 
                  maxWidth: { xs: '100%', sm: '400px' }
                }}
              />
              <Button
                variant="outlined"
                startIcon={<FilterListIcon />}
                sx={{
                  borderColor: 'rgba(10, 182, 188, 0.3)',
                  color: '#0AB6BC',
                  minWidth: '100px',
                  '&:hover': {
                    borderColor: 'rgba(10, 182, 188, 0.5)',
                    backgroundColor: 'rgba(10, 182, 188, 0.1)'
                  }
                }}
              >
                Filter
              </Button>
            </Stack>

            {/* Repository Grid */}
            <Box sx={{ 
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
              gap: 3
            }}>
              {filteredRepositories.map((repo) => (
                <RepositoryCard
                  key={repo.id}
                  repository={repo}
                  onToggleMonitoring={handleToggleMonitoring}
                  onViewDetails={handleViewRepositoryDetails}
                />
              ))}
            </Box>
          </Box>
        )}

        {activeTab === 2 && (
          <Box>
            <Typography variant="h5" sx={{ color: '#F6F6F6', mb: 3, fontSize: { xs: '1.25rem', md: '1.5rem' } }}>
              Security Alerts
            </Typography>
            <Box sx={{ 
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
              gap: 3
            }}>
              {mockQuery.recentAlerts.map((alert) => (
                <SecurityAlertCard
                  key={alert.id}
                  alert={alert}
                  repositoryName={mockStore.repositories.find(r => r.id === alert.repositoryId)?.name}
                  onViewDetails={handleViewAlertDetails}
                />
              ))}
            </Box>
          </Box>
        )}

        {activeTab === 3 && (
          <Box>
            <Typography variant="h5" sx={{ color: '#F6F6F6', mb: 3, fontSize: { xs: '1.25rem', md: '1.5rem' } }}>
              Pipeline Logs
            </Typography>
            <Box sx={{ 
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
              gap: 3
            }}>
              {mockQuery.pipelineLogs.map((log) => (
                <PipelineLogCard
                  key={log.id}
                  log={log}
                  repositoryName={mockStore.repositories.find(r => r.id === log.repositoryId)?.name}
                  onViewDetails={handleViewLogDetails}
                />
              ))}
            </Box>
          </Box>
        )}
      </ContentContainer>
      </DashboardContainer>
    </>
  );
};

export default Dashboard;