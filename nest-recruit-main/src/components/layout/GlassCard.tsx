import { ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  headerActions?: ReactNode;
  variant?: 'default' | 'elevated' | 'subtle';
}

const GlassCard = ({ 
  title, 
  description, 
  children, 
  className, 
  headerActions, 
  variant = 'default' 
}: GlassCardProps) => {
  const variants = {
    default: 'backdrop-blur-xl bg-card/80 border border-white/20 shadow-card',
    elevated: 'backdrop-blur-xl bg-card/90 border border-white/30 shadow-elegant',
    subtle: 'backdrop-blur-lg bg-card/60 border border-white/10 shadow-card'
  };

  return (
    <Card className={cn(variants[variant], className)}>
      {(title || description || headerActions) && (
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            {title && <CardTitle className="text-xl font-semibold">{title}</CardTitle>}
            {description && (
              <CardDescription className="text-muted-foreground mt-1">
                {description}
              </CardDescription>
            )}
          </div>
          {headerActions && (
            <div className="flex items-center gap-2">
              {headerActions}
            </div>
          )}
        </CardHeader>
      )}
      <CardContent className={cn(!title && !description && !headerActions && "pt-6")}>
        {children}
      </CardContent>
    </Card>
  );
};

export default GlassCard;