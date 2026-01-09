import React, { useEffect } from 'react';
import { useApp } from '@/contexts/AppContext';

export function SplashScreen() {
  const { navigateTo } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigateTo('welcome');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigateTo]);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-background">
      {/* Logo */}
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-glow animate-pulse-soft">
          <span className="text-4xl font-bold text-primary-foreground">P</span>
        </div>
      </div>
      
      {/* App Name */}
      <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent mb-2">
        PayPlan
      </h1>
      <p className="ios-subhead text-muted-foreground">Master Your Money</p>
      
      {/* Loading indicator */}
      <div className="absolute bottom-32 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div 
            key={i}
            className="w-2 h-2 rounded-full bg-primary animate-pulse-soft"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
}
