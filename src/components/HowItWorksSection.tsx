import React from 'react';
import { Box, Typography, Stack, Card, CardContent } from '@mui/material';
import { styled } from '@mui/material/styles';
import GitHubIcon from '@mui/icons-material/GitHub';
import StreamIcon from '@mui/icons-material/Stream';
import PsychologyIcon from '@mui/icons-material/Psychology';
import NotificationImportantIcon from '@mui/icons-material/NotificationImportant';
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
    background: 'linear-gradient(180deg, rgba(2, 27, 35, 0.6) 0%, rgba(10, 182, 188, 0.04) 50%, rgba(4, 92, 67, 0.06) 100%)',
    zIndex: 0
  }
}));

const StepCard = styled(Card)(({ theme }) => ({
  background: 'rgba(10, 182, 188, 0.08)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(10, 182, 188, 0.2)',
  borderRadius: '20px',
  padding: '10px',
  height: '100%',
  position: 'relative',
  overflow: 'visible',
  transition: 'all 0.3s ease',
  boxShadow: '0 8px 32px rgba(10, 182, 188, 0.15)',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(10, 182, 188, 0.25)',
    background: 'rgba(10, 182, 188, 0.12)',
    border: '1px solid rgba(10, 182, 188, 0.3)',
    '& .step-icon': {
      transform: 'scale(1.1) rotate(5deg)',
      background: `linear-gradient(45deg, #0AB6BC, #045C43)`,
      boxShadow: '0 12px 30px rgba(10, 182, 188, 0.4)'
    }
  }
}));

const StepIcon = styled(Box)(({ theme }) => ({
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  background: `linear-gradient(135deg, #3DC4C9, #3DC4C9)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '10px',
  transition: 'all 0.3s ease',
  boxShadow: '0 8px 25px rgba(0, 102, 255, 0.2)',
  '& .MuiSvgIcon-root': {
    fontSize: '2rem',
    color: '#F6F6F6'
  }
}));

const StepNumber = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '-15px',
  right: '-15px',
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  background: `linear-gradient(45deg, #045C43, #0AB6BC)`,
  color: '#F6F6F6',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 700,
  fontSize: '1.2rem',
  boxShadow: '0 4px 15px rgba(4, 92, 67, 0.4)',
  border: '1px solid rgba(4, 92, 67, 0.3)'
}));

const ConnectorLine = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  right: '-50px',
  width: '100px',
  height: '2px',
  background: `linear-gradient(90deg, #0AB6BC, transparent)`,
  transform: 'translateY(-50%)',
  '&::after': {
    content: '""',
    position: 'absolute',
    right: '-8px',
    top: '-4px',
    width: '0',
    height: '0',
    borderLeft: '8px solid ' + '#0AB6BC',
    borderTop: '5px solid transparent',
    borderBottom: '5px solid transparent'
  },
  [theme.breakpoints.down('md')]: {
    display: 'none'
  }
}));

const steps = [
  {
    icon: <GitHubIcon />,
    title: 'Connect Your Repository',
    description: 'Sign in with GitHub and select repositories to monitor. Grant read-only access to your CI/CD workflows.'
  },
  {
    icon: <StreamIcon />,
    title: 'Stream CI/CD Logs',
    description: 'Pull logs in real-time from GitHub Actions, Jenkins, and other CI/CD tools with sub-second latency.'
  },
  {
    icon: <PsychologyIcon />,
    title: 'AI-Powered Detection',
    description: 'Ensemble + Transformer models analyze logs for anomalies using advanced machine learning algorithms.'
  },
  {
    icon: <NotificationImportantIcon />,
    title: 'Get Instant Alerts',
    description: 'Receive Slack/email alerts and view detailed results in your personalized security dashboard.'
  }
];

const HowItWorksSection: React.FC = () => {
  return (
    <SectionContainer>
      {/* Gradient spotlights for ambient lighting */}
      <GradientSpotlight 
        variant="accent" 
        size="large" 
        position={{ top: '15%', right: '10%' }}
        opacity={0.1}
      />
      <GradientSpotlight 
        variant="primary" 
        size="medium" 
        position={{ bottom: '20%', left: '20%' }}
        opacity={0.12}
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
            How It Works
          </Typography>
          <Typography 
            variant="h6" 
            className="max-w-2xl"
            sx={{ color: '#B0BEC5' }}
          >
            Get started with AI-powered security monitoring in just four simple steps
          </Typography>
        </Stack>

        <Box className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <Box key={index} className="relative">
              <StepCard>
                <StepNumber>{index + 1}</StepNumber>
                {index < steps.length - 1 && <ConnectorLine />}
                
                <CardContent className="text-center p-0">
                  <StepIcon className="step-icon mx-auto">
                    {step.icon}
                  </StepIcon>
                  
                  <Typography 
                    variant="h6" 
                    className="mb-3 font-semibold"
                    color="#F6F6F6"
                  >
                    {step.title}
                  </Typography>
                  
                  <Typography 
                    variant="body2" 
                    color="#B0BEC5"
                    className="leading-relaxed"
                  >
                    {step.description}
                  </Typography>
                </CardContent>
              </StepCard>
            </Box>
          ))}
        </Box>
      </Stack>
    </SectionContainer>
  );
};

export default HowItWorksSection;