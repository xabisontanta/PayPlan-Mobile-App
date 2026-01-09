import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

export function WelcomeScreen() {
  const { navigateTo } = useApp();

  return (
    <div className="flex flex-col h-full bg-background safe-top safe-bottom">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        {/* Animated Rings */}
        <div className="relative w-48 h-48 mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-pulse-soft" />
          <div className="absolute inset-4 rounded-full border-4 border-primary/40 animate-pulse-soft" style={{ animationDelay: '0.2s' }} />
          <div className="absolute inset-8 rounded-full border-4 border-primary/60 animate-pulse-soft" style={{ animationDelay: '0.4s' }} />
          <div className="absolute inset-12 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-glow">
            <span className="text-5xl font-bold text-primary-foreground">P</span>
          </div>
        </div>
        
        <h1 className="ios-title-large mb-3">Welcome to PayPlan</h1>
        <p className="ios-body text-muted-foreground mb-2">
          Take control of your finances with smart budgeting, bill tracking, and AI-powered insights.
        </p>
        <p className="ios-subhead text-primary font-medium">
          Built for South Africa 🇿🇦
        </p>
      </div>
      
      {/* Actions */}
      <div className="px-6 pb-8 space-y-3">
        <button
          onClick={() => navigateTo('signup')}
          className="w-full btn-primary-glow flex items-center justify-center gap-2"
        >
          Get Started
          <ChevronRight className="w-5 h-5" />
        </button>
        
        <button
          onClick={() => navigateTo('login')}
          className="w-full py-3 rounded-xl bg-secondary text-foreground ios-headline"
        >
          I already have an account
        </button>
        
        <p className="text-center ios-caption text-muted-foreground pt-2">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </div>
    </div>
  );
}
