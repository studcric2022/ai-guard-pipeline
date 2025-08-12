import React from 'react';
import { Box, Typography, Stack, CardContent, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import SpeedIcon from '@mui/icons-material/Speed';
import CloudIcon from '@mui/icons-material/Cloud';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BarChartIcon from '@mui/icons-material/BarChart';
import VerifiedIcon from '@mui/icons-material/Verified';
import GradientSpotlight from '@/components/GradientSpotlight';
import DarkGlassCard from '@/components/DarkGlassCard';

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
    background: 'linear-gradient(180deg, rgba(15, 167, 124, 0.05) 0%, rgba(10, 182, 188, 0.03) 50%, rgba(2, 27, 35, 0.08) 100%)',
    zIndex: 0
  }
}));

const FeatureIcon = styled(Box)(({ theme }) => ({
  width: '70px',
  height: '70px',
  borderRadius: '20px',
  background: `linear-gradient(135deg, #0AB6BC, #045C43)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '10px',
  transition: 'all 0.3s ease',
  boxShadow: '0 8px 25px rgba(10, 182, 188, 0.3)',
  '& .MuiSvgIcon-root': {
    fontSize: '2rem',
    color: '#F6F6F6'
  }
}));

const FeatureBadge = styled(Chip)(({ theme }) => ({
  position: 'absolute',
  top: '20px',
  right: '20px',
  background: 'linear-gradient(45deg, #0AB6BC, #045C43)',
  color: '#F6F6F6',
  fontWeight: 600,
  fontSize: '0.75rem',
  transition: 'all 0.3s ease',
  border: '1px solid rgba(10, 182, 188, 0.3)'
}));

const features = [
  {
    icon: <SpeedIcon />,
    title: 'Real-Time Monitoring',
    description: 'Monitor your CI/CD pipelines with less than 2-second latency. Get instant insights into your DevOps workflows.',
    badge: 'Fast',
    highlight: '<2s latency',
    variant: 'primary' as const
  },
  {
    icon: <CloudIcon />,
    title: 'Multi-Cloud Ready',
    description: 'Seamlessly integrate with AWS, Google Cloud Platform, and Microsoft Azure. One platform for all your cloud infrastructure.',
    badge: 'Universal',
    highlight: 'AWS • GCP • Azure',
    variant: 'secondary' as const
  },
  {
    icon: <AutoAwesomeIcon />,
    title: 'Adaptive Learning',
    description: 'Advanced reinforcement learning algorithms that continuously improve detection accuracy based on your specific patterns.',
    badge: 'Smart',
    highlight: 'ML-Powered',
    variant: 'accent' as const
  },
  {
    icon: <BarChartIcon />,
    title: 'Rich Visualization',
    description: 'Beautiful dashboards powered by Grafana and ELK Stack. Visualize threats, trends, and system health in real-time.',
    badge: 'Visual',
    highlight: 'Grafana & ELK',
    variant: 'primary' as const
  },
  {
    icon: <VerifiedIcon />,
    title: 'Low False Positives',
    description: 'Our ensemble models deliver 20% fewer false positives compared to traditional LSTM-based security systems.',
    badge: 'Accurate',
    highlight: '20% Better',
    variant: 'secondary' as const
  }
];

const FeaturesSection: React.FC = () => {
  return (
    <SectionContainer>
      {/* Gradient spotlights for ambient lighting */}
      <GradientSpotlight 
        variant="secondary" 
        size="large" 
        position={{ top: '20%', left: '10%' }}
        opacity={0.12}
      />
      <GradientSpotlight 
        variant="primary" 
        size="medium" 
        position={{ bottom: '30%', right: '15%' }}
        opacity={0.15}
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
            Powerful Features
          </Typography>
          <Typography 
            variant="h6" 
            color="#B0BEC5"
            className="max-w-3xl"
              sx={{ color: '#B0BEC5' }}
          >
            Enterprise-grade security monitoring with cutting-edge AI technology
          </Typography>
        </Stack>

        {/* Asymmetric grid layout */}
        <Box className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Large feature card spanning 2 columns */}
          <Box className="lg:col-span-2">
            <DarkGlassCard variant={features[0].variant} className="h-full relative">
              <FeatureBadge className="feature-badge" label={features[0].badge} />
              <CardContent className="p-6 h-full flex flex-col">
                <FeatureIcon className="feature-icon">
                  {features[0].icon}
                </FeatureIcon>
                
                <Typography 
                  variant="h4" 
                  className="mb-3 font-semibold"
                  color="#F6F6F6"
                >
                  {features[0].title}
                </Typography>
                
                <Typography 
                  variant="body1" 
                  color="#B0BEC5"
                  className="mb-4 leading-relaxed flex-grow"
                  sx={{ color: '#B0BEC5' }}
                >
                  {features[0].description}
                </Typography>
                
                <Box 
                  className="p-4 rounded-xl"
                  sx={{ 
                    background: 'rgba(10, 182, 188, 0.1)',
                    border: '1px solid rgba(10, 182, 188, 0.2)'
                  }}
                >
                  <Typography 
                    variant="h6" 
                    className="font-bold text-center"
                    sx={{ color: '#0AB6BC' }}
                  >
                    {features[0].highlight}
                  </Typography>
                </Box>
              </CardContent>
            </DarkGlassCard>
          </Box>

          {/* Regular feature cards */}
          {features.slice(1).map((feature, index) => (
            <Box key={index + 1} className={index === 0 ? 'lg:row-span-1' : ''}>
              <DarkGlassCard variant={feature.variant} className="h-full relative">
                <FeatureBadge className="feature-badge" label={feature.badge} />
                <CardContent className="p-6">
                  <FeatureIcon className="feature-icon">
                    {feature.icon}
                  </FeatureIcon>
                  
                  <Typography 
                    variant="h6" 
                    className="mb-3 font-semibold"
                    color="#F6F6F6"
                  >
                    {feature.title}
                  </Typography>
                  
                  <Typography 
                    variant="body2" 
                    color="#B0BEC5"
                    className="mb-4 leading-relaxed"
                    sx={{ color: '#B0BEC5' }}
                  >
                    {feature.description}
                  </Typography>
                  
                  <Box 
                    className="p-3 rounded-lg"
                    sx={{ 
                      background: feature.variant === 'secondary' 
                        ? 'rgba(4, 92, 67, 0.15)' 
                        : 'rgba(10, 182, 188, 0.08)',
                      border: feature.variant === 'secondary'
                        ? '1px solid rgba(4, 92, 67, 0.25)'
                        : '1px solid rgba(10, 182, 188, 0.15)'
                    }}
                  >
                    <Typography 
                      variant="body2" 
                      className="font-semibold text-center"
                      sx={{ 
                        color: feature.variant === 'secondary' ? '#045C43' : '#0AB6BC'
                      }}
                    >
                      {feature.highlight}
                    </Typography>
                  </Box>
                </CardContent>
              </DarkGlassCard>
            </Box>
          ))}
        </Box>  
      </Stack>
    </SectionContainer>
  );
};

export default FeaturesSection;