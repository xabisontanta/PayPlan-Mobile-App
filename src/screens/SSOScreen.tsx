import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Check } from 'lucide-react';

export function SSOScreen() {
  const { navigateTo } = useApp();
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleContinue = () => {
    navigateTo('kyc');
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Sign In" showBack />
      
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {loading ? (
          <>
            <div className="w-20 h-20 rounded-full border-4 border-primary border-t-transparent animate-spin mb-6" />
            <p className="ios-body text-muted-foreground">Authenticating with provider...</p>
          </>
        ) : (
          <>
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mb-6 shadow-glow">
              <Check className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="ios-title mb-2">Authentication Successful</h2>
            <p className="ios-subhead text-muted-foreground text-center mb-8">
              You've been signed in with your account
            </p>
            <button onClick={handleContinue} className="btn-primary-glow">
              Continue Setup
            </button>
          </>
        )}
      </div>
    </div>
  );
}
