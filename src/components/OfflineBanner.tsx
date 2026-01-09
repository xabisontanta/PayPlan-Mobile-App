import React from 'react';
import { WifiOff } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

export function OfflineBanner() {
  const { demoSettings } = useApp();

  if (!demoSettings.offline) return null;

  return (
    <div className="absolute top-[47px] left-0 right-0 bg-warning/90 py-2 px-4 flex items-center justify-center gap-2 z-40">
      <WifiOff className="w-4 h-4 text-warning-foreground" />
      <span className="ios-caption text-warning-foreground font-medium">You're offline</span>
    </div>
  );
}
