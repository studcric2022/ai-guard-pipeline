import React from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface DarkGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'accent';
  glowEffect?: boolean;
}

const DarkGlassCard: React.FC<DarkGlassCardProps> = ({
  variant = 'primary',
  glowEffect = true,
  children,
  className,
  ...props
}) => {
  const variantClasses = {
    primary: cn(
      'bg-primary/10 border-primary/20',
      glowEffect && 'shadow-lg shadow-primary/25 hover:shadow-primary/40'
    ),
    secondary: cn(
      'bg-secondary/15 border-secondary/25',
      glowEffect && 'shadow-lg shadow-secondary/30 hover:shadow-secondary/50'
    ),
    accent: cn(
      'bg-accent/5 border-accent/10',
      glowEffect && 'shadow-lg shadow-accent/15 hover:shadow-accent/25'
    )
  };

  return (
    <Card 
      className={cn(
        'backdrop-blur-md border transition-all duration-300 hover:scale-[1.02]',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </Card>
  );
};

export default DarkGlassCard;