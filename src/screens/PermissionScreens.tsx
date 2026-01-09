import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { Bell, Fingerprint } from 'lucide-react';

export function PermissionNotificationsScreen() {
  const { navigateTo } = useApp();

  return (
    <div className="flex flex-col h-full bg-background safe-top safe-bottom">
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-6">
          <Bell className="w-12 h-12 text-primary" />
        </div>
        
        <h2 className="ios-title-large mb-3">Stay on Track</h2>
        <p className="ios-body text-muted-foreground mb-8">
          Get reminders for upcoming bills, budget alerts, and weekly insights to help you stay on top of your finances.
        </p>
        
        <button
          onClick={() => navigateTo('permission-biometrics')}
          className="w-full btn-primary-glow mb-3"
        >
          Enable Notifications
        </button>
        
        <button
          onClick={() => navigateTo('permission-biometrics')}
          className="w-full py-3 text-muted-foreground ios-subhead"
        >
          Not now
        </button>
      </div>
    </div>
  );
}

export function PermissionBiometricsScreen() {
  const { navigateTo } = useApp();

  const handleComplete = () => {
    navigateTo('home', true);
  };

  return (
    <div className="flex flex-col h-full bg-background safe-top safe-bottom">
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-6">
          <Fingerprint className="w-12 h-12 text-primary" />
        </div>
        
        <h2 className="ios-title-large mb-3">Secure Access</h2>
        <p className="ios-body text-muted-foreground mb-8">
          Use Face ID or Touch ID for quick, secure access to your financial data.
        </p>
        
        <button
          onClick={handleComplete}
          className="w-full btn-primary-glow mb-3"
        >
          Enable Biometrics
        </button>
        
        <button
          onClick={handleComplete}
          className="w-full py-3 text-muted-foreground ios-subhead"
        >
          Use passcode instead
        </button>
      </div>
    </div>
  );
}
