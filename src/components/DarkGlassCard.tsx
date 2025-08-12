import React from 'react';
import { Card, CardProps } from '@mui/material';
import { styled } from '@mui/material/styles';

interface DarkGlassCardProps extends CardProps {
  variant?: 'primary' | 'secondary' | 'accent';
  glowEffect?: boolean;
}

const GlassCardBase = styled(Card)<{
  variant: 'primary' | 'secondary' | 'accent';
  glowEffect: boolean;
}>(({ theme, variant, glowEffect }) => {
  const variantStyles = {
    primary: {
      background: 'rgba(10, 182, 188, 0.08)',
      border: '1px solid rgba(10, 182, 188, 0.2)',
      boxShadow: glowEffect 
        ? '0 8px 32px rgba(10, 182, 188, 0.15), inset 0 1px 0 rgba(10, 182, 188, 0.2)' 
        : '0 8px 32px rgba(0, 0, 0, 0.3)',
      '&:hover': {
        background: 'rgba(10, 182, 188, 0.12)',
        border: '1px solid rgba(10, 182, 188, 0.3)',
        boxShadow: glowEffect 
          ? '0 12px 40px rgba(10, 182, 188, 0.25), inset 0 1px 0 rgba(10, 182, 188, 0.3)' 
          : '0 12px 40px rgba(0, 0, 0, 0.4)'
      }
    },
    secondary: {
      background: 'rgba(4, 92, 67, 0.12)',
      border: '1px solid rgba(4, 92, 67, 0.25)',
      boxShadow: glowEffect 
        ? '0 8px 32px rgba(4, 92, 67, 0.2), inset 0 1px 0 rgba(4, 92, 67, 0.3)' 
        : '0 8px 32px rgba(0, 0, 0, 0.3)',
      '&:hover': {
        background: 'rgba(4, 92, 67, 0.18)',
        border: '1px solid rgba(4, 92, 67, 0.35)',
        boxShadow: glowEffect 
          ? '0 12px 40px rgba(4, 92, 67, 0.3), inset 0 1px 0 rgba(4, 92, 67, 0.4)' 
          : '0 12px 40px rgba(0, 0, 0, 0.4)'
      }
    },
    accent: {
      background: 'rgba(246, 246, 246, 0.05)',
      border: '1px solid rgba(246, 246, 246, 0.1)',
      boxShadow: glowEffect 
        ? '0 8px 32px rgba(246, 246, 246, 0.1), inset 0 1px 0 rgba(246, 246, 246, 0.15)' 
        : '0 8px 32px rgba(0, 0, 0, 0.3)',
      '&:hover': {
        background: 'rgba(246, 246, 246, 0.08)',
        border: '1px solid rgba(246, 246, 246, 0.15)',
        boxShadow: glowEffect 
          ? '0 12px 40px rgba(246, 246, 246, 0.15), inset 0 1px 0 rgba(246, 246, 246, 0.2)' 
          : '0 12px 40px rgba(0, 0, 0, 0.4)'
      }
    }
  };

  return {
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden',
    ...variantStyles[variant]
  };
});

const DarkGlassCard: React.FC<DarkGlassCardProps> = ({
  variant = 'primary',
  glowEffect = true,
  children,
  ...props
}) => {
  return (
    <GlassCardBase 
      variant={variant} 
      glowEffect={glowEffect}
      {...props}
    >
      {children}
    </GlassCardBase>
  );
};

export default DarkGlassCard;