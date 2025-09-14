import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

interface GradientSpotlightProps {
  variant?: 'primary' | 'secondary' | 'accent';
  size?: 'small' | 'medium' | 'large';
  position?: {
    top?: string;
    left?: string;
    right?: string;
    bottom?: string;
  };
  animate?: boolean;
  opacity?: number;
}

const SpotlightBase = styled(Box, {
  shouldForwardProp: (prop) => !['variant', 'size', 'animate', 'opacity'].includes(prop as string),
})<{
  variant: 'primary' | 'secondary' | 'accent';
  size: 'small' | 'medium' | 'large';
  animate: boolean;
  opacity: number;
}>(({ theme, variant, size, animate, opacity }) => {
  const sizeMap = {
    small: '200px',
    medium: '400px',
    large: '600px'
  };

  const gradientMap = {
    primary: `radial-gradient(circle, rgba(10, 182, 188, ${opacity}) 0%, rgba(10, 182, 188, ${opacity * 0.5}) 30%, transparent 70%)`,
    secondary: `radial-gradient(circle, rgba(4, 92, 67, ${opacity}) 0%, rgba(4, 92, 67, ${opacity * 0.6}) 35%, transparent 70%)`,
    accent: `radial-gradient(circle, rgba(246, 246, 246, ${opacity * 0.4}) 0%, rgba(246, 246, 246, ${opacity * 0.2}) 40%, transparent 70%)`
  };

  return {
    position: 'absolute',
    width: sizeMap[size],
    height: sizeMap[size],
    background: gradientMap[variant],
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 0,
    animation: animate ? 'spotlightDrift 8s ease-in-out infinite' : 'none',
    filter: 'blur(1px)'
  };
});

const GradientSpotlight: React.FC<GradientSpotlightProps> = ({
  variant = 'primary',
  size = 'medium',
  position = { top: '50%', left: '50%' },
  animate = true,
  opacity = 0.15
}) => {
  return (
    <SpotlightBase
      variant={variant}
      size={size}
      animate={animate}
      opacity={opacity}
      sx={{
        ...position,
        transform: 'translate(-50%, -50%)'
      }}
    />
  );
};

export default GradientSpotlight;