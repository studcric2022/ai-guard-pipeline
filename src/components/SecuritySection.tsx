import React from 'react';
import { Box, Typography, Stack, Card, CardContent, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import SecurityIcon from '@mui/icons-material/Security';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import GitHubIcon from '@mui/icons-material/GitHub';
import GradientSpotlight from '@/components/GradientSpotlight';
import DarkGlassCard from '@/components/DarkGlassCard';
import { Shield } from 'lucide-react';

const SectionContainer = styled(Box)(({ theme }) => ({
  padding: '10px',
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
    background: 'linear-gradient(180deg, rgba(4, 92, 67, 0.06) 0%, rgba(2, 27, 35, 0.8) 50%, rgba(10, 182, 188, 0.04) 100%)',
    zIndex: 0
  }
}));

const SecurityIcon_Styled = styled(Box)(({ theme }) => ({
  width: '60px',
  height: '60px',
  borderRadius: '16px',
  background: `linear-gradient(135deg, #3DC4C9, #3DC4C9)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '10px',
  transition: 'all 0.3s ease',
  '& .MuiSvgIcon-root': {
    fontSize: '1.8rem',
    color: 'white'
  }
}));

const TrustBadge = styled(Chip)(({ theme }) => ({
  background: `linear-gradient(45deg, #0AB6BC, #045C43)`,
  color: 'white',
  fontWeight: 600,
  fontSize: '0.75rem',
  border: '1px solid rgba(10, 182, 188, 0.3)',
  '& .MuiChip-icon': {
    color: 'white'
  }
}));

const OAuthScopeBox = styled(Box)(({ theme }) => ({
  background: 'rgba(4, 92, 67, 0.12)',
  border: '1px solid rgba(4, 92, 67, 0.25)',
  borderRadius: '12px',
  padding: '10px',
  marginBottom: '10px',
  backdropFilter: 'blur(10px)'
}));

const securityFeatures = [
  {
    icon: <GitHubIcon />,
    title: 'GitHub OAuth Scopes',
    description: 'We only request minimal permissions needed for monitoring',
    details: [
      'repo: Read access to selected repositories',
      'read:org: Access to organization repositories',
      'read:workflow: Read GitHub Actions workflow logs'
    ]
  },
  {
    icon: <LockIcon />,
    title: 'Data Encryption',
    description: 'Your data is protected with enterprise-grade encryption',
    details: [
      'AES-256 encryption at rest',
      'TLS 1.3 encryption in transit',
      'End-to-end encrypted log processing'
    ]
  },
  {
    icon: <VisibilityOffIcon />,
    title: 'Privacy First',
    description: 'We never modify your code or access sensitive information',
    details: [
      'Read-only access to CI/CD logs',
      'No access to source code',
      'No modification of repositories or workflows'
    ]
  },
  {
    icon: <VerifiedUserIcon />,
    title: 'Compliance Ready',
    description: 'Built with enterprise security standards in mind',
    details: [
      'SOC 2 Type II compliant infrastructure',
      'GDPR and CCPA compliant data handling',
      'Regular security audits and penetration testing'
    ]
  }
];

const SecuritySection: React.FC = () => {
  return (
    <SectionContainer>
      {/* Gradient spotlights for security section */}
      <GradientSpotlight 
        variant="secondary" 
        size="large" 
        position={{ top: '30%', left: '20%' }}
        opacity={0.12}
      />
      <GradientSpotlight 
        variant="accent" 
        size="medium" 
        position={{ bottom: '25%', right: '15%' }}
        opacity={0.08}
      />

      <Stack sx={{ px: 4, maxWidth: '1400px', mx: 'auto', position: 'relative', zIndex: 1 }} spacing={6}>
        <Stack alignItems="center" spacing={2} sx={{ textAlign: 'center' }}>
          <TrustBadge 
            icon={<SecurityIcon />} 
            label="Enterprise Security" 
          />
          <Typography 
            variant="h2" 
            sx={{ 
              fontSize: { xs: '2rem', md: '2.5rem' },
              background: 'linear-gradient(45deg, #F6F6F6, #045C43)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 600
            }}
          >
            Security & Privacy
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              color: '#B0BEC5',
              maxWidth: '800px'
            }}
          >
            Your security is our priority. We follow industry best practices to protect your data and respect your privacy.
          </Typography>
        </Stack>

        <Box sx={{ 
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          gap: 4
        }}>
          {securityFeatures.map((feature, index) => (
            <DarkGlassCard key={index} variant="secondary" sx={{ height: '100%' }}>
              <Box sx={{ p: 0 }}>
                <SecurityIcon_Styled>
                  {feature.icon}
                </SecurityIcon_Styled>
                
                <Typography 
                  variant="h5" 
                  sx={{ 
                    mb: 2, 
                    fontWeight: 600,
                    color: '#F6F6F6'
                  }}
                >
                  {feature.title}
                </Typography>
                
                <Typography 
                  variant="body1" 
                  sx={{ 
                    mb: 3, 
                    lineHeight: 1.6,
                    color: '#B0BEC5'
                  }}
                >
                  {feature.description}
                </Typography>
                
                <Stack spacing={1}>
                  {feature.details.map((detail, detailIndex) => (
                    <Box 
                      key={detailIndex}
                      sx={{ 
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 2,
                        p: 2,
                        borderRadius: 2,
                        background: 'rgba(4, 92, 67, 0.1)',
                        border: '1px solid rgba(4, 92, 67, 0.2)'
                      }}
                    >
                      <Box 
                        sx={{ 
                          width: 8, 
                          height: 8, 
                          borderRadius: '50%',
                          background: '#045C43',
                          mt: 1,
                          flexShrink: 0
                        }}
                      />
                      <Typography variant="body2" sx={{ color: '#B0BEC5' }}>
                        {detail}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </DarkGlassCard>
          ))}
        </Box>

        {/* OAuth Consent Information */}
        <Card sx={{ 
          background: 'rgba(10, 182, 188, 0.1)',
          border: '1px solid rgba(10, 182, 188, 0.2)',
          borderRadius: 3
        }}>
          <CardContent sx={{ p: 4, textAlign: 'center' }}>
            <Shield style={{ height: '48px', width: '48px', color: '#0AB6BC', margin: '0 auto 16px' }} />
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 600, color: '#F6F6F6' }}>
              GitHub OAuth Permissions
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, color: '#B0BEC5', maxWidth: '800px', mx: 'auto' }}>
              By signing in, you grant permission to read CI/CD logs for analysis. 
              We never modify your repositories, access sensitive data, or make changes to your codebase.
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap">
              <Box sx={{ 
                background: 'rgba(10, 182, 188, 0.1)',
                border: '1px solid rgba(10, 182, 188, 0.2)',
                borderRadius: 2,
                px: 3,
                py: 1
              }}>
                <Typography variant="body2" sx={{ fontWeight: 500, color: '#0AB6BC' }}>
                  repo (read-only)
                </Typography>
              </Box>
              <Box sx={{ 
                background: 'rgba(10, 182, 188, 0.1)',
                border: '1px solid rgba(10, 182, 188, 0.2)',
                borderRadius: 2,
                px: 3,
                py: 1
              }}>
                <Typography variant="body2" sx={{ fontWeight: 500, color: '#0AB6BC' }}>
                  read:org
                </Typography>
              </Box>
              <Box sx={{ 
                background: 'rgba(10, 182, 188, 0.1)',
                border: '1px solid rgba(10, 182, 188, 0.2)',
                borderRadius: 2,
                px: 3,
                py: 1
              }}>
                <Typography variant="body2" sx={{ fontWeight: 500, color: '#0AB6BC' }}>
                  read:workflow
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </SectionContainer>
  );
};

export default SecuritySection;