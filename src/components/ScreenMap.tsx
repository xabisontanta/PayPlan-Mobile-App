import React from 'react';
import { X, Bug } from 'lucide-react';
import { useApp, Screen } from '@/contexts/AppContext';

const screenGroups = [
  {
    title: 'Auth & Onboarding',
    screens: [
      { id: 'splash', label: 'Splash' },
      { id: 'welcome', label: 'Welcome' },
      { id: 'login', label: 'Login' },
      { id: 'signup', label: 'Sign Up' },
      { id: 'otp', label: 'OTP Verify' },
      { id: 'sso', label: 'SSO' },
      { id: 'kyc', label: 'KYC' },
      { id: 'onboarding-income', label: 'Onboarding: Income' },
      { id: 'onboarding-expenses', label: 'Onboarding: Expenses' },
      { id: 'onboarding-method', label: 'Onboarding: Method' },
      { id: 'onboarding-bank', label: 'Onboarding: Bank' },
      { id: 'permission-notifications', label: 'Permission: Notifications' },
      { id: 'permission-biometrics', label: 'Permission: Biometrics' },
    ] as { id: Screen; label: string }[],
  },
  {
    title: 'Main Tabs',
    screens: [
      { id: 'home', label: 'Home' },
      { id: 'transactions', label: 'Transactions' },
      { id: 'plan', label: 'Plan' },
      { id: 'insights', label: 'Insights' },
      { id: 'profile', label: 'Profile' },
    ] as { id: Screen; label: string }[],
  },
  {
    title: 'Transactions',
    screens: [
      { id: 'transaction-detail', label: 'Transaction Detail' },
      { id: 'add-transaction', label: 'Add Transaction' },
      { id: 'categories-manager', label: 'Categories Manager' },
    ] as { id: Screen; label: string }[],
  },
  {
    title: 'Plan',
    screens: [
      { id: 'budgets', label: 'Budgets' },
      { id: 'bills', label: 'Bills' },
      { id: 'bill-detail', label: 'Bill Detail' },
      { id: 'subscriptions', label: 'Subscriptions' },
      { id: 'sinking-funds', label: 'Sinking Funds' },
      { id: 'debt-planner', label: 'Debt Planner' },
    ] as { id: Screen; label: string }[],
  },
  {
    title: 'Insights',
    screens: [
      { id: 'monthly-report', label: 'Monthly Report' },
      { id: 'forecast', label: 'Forecast' },
      { id: 'goals', label: 'Goals' },
      { id: 'export', label: 'Export' },
    ] as { id: Screen; label: string }[],
  },
  {
    title: 'Profile & Settings',
    screens: [
      { id: 'accounts', label: 'Accounts' },
      { id: 'notifications-settings', label: 'Notifications' },
      { id: 'security', label: 'Security' },
      { id: 'data-controls', label: 'Data Controls' },
      { id: 'help-center', label: 'Help Center' },
      { id: 'premium-upsell', label: 'Premium Upsell' },
      { id: 'demo-settings', label: 'Demo Settings' },
    ] as { id: Screen; label: string }[],
  },
  {
    title: 'Premium Features',
    screens: [
      { id: 'ai-coach', label: 'AI Coach' },
      { id: 'multi-currency', label: 'Multi-Currency' },
      { id: 'family-sharing', label: 'Family Sharing' },
    ] as { id: Screen; label: string }[],
  },
];

export function ScreenMapButton() {
  const { setShowScreenMap } = useApp();
  
  return (
    <button
      onClick={() => setShowScreenMap(true)}
      className="fixed bottom-24 right-4 z-50 w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-glow"
    >
      <Bug className="w-5 h-5 text-primary-foreground" />
    </button>
  );
}

export function ScreenMapDrawer() {
  const { showScreenMap, setShowScreenMap, navigateTo, currentScreen } = useApp();
  
  if (!showScreenMap) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 z-50 animate-fade-in"
        onClick={() => setShowScreenMap(false)}
      />
      
      {/* Drawer */}
      <div className="absolute top-0 right-0 bottom-0 w-[300px] bg-background-elevated z-50 animate-slide-up overflow-hidden flex flex-col shadow-elevated">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-border safe-top">
          <h2 className="ios-headline">Screen Map</h2>
          <button 
            onClick={() => setShowScreenMap(false)}
            className="p-2 -mr-2"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
        
        {/* Screens List */}
        <div className="flex-1 overflow-auto hide-scrollbar pb-20">
          {screenGroups.map((group) => (
            <div key={group.title} className="py-3">
              <h3 className="ios-caption text-muted-foreground uppercase tracking-wider px-4 mb-2">
                {group.title}
              </h3>
              <div className="space-y-0.5">
                {group.screens.map((screen) => (
                  <button
                    key={screen.id}
                    onClick={() => {
                      navigateTo(screen.id);
                      setShowScreenMap(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 ios-subhead transition-colors ${
                      currentScreen === screen.id 
                        ? 'bg-primary/20 text-primary' 
                        : 'hover:bg-secondary'
                    }`}
                  >
                    {screen.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
