import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Link2, Sparkles, ChevronRight } from 'lucide-react';

const banks = [
  { id: 'fnb', name: 'FNB', logo: '🏦' },
  { id: 'standard', name: 'Standard Bank', logo: '🏛️' },
  { id: 'absa', name: 'Absa', logo: '🔴' },
  { id: 'nedbank', name: 'Nedbank', logo: '🟢' },
  { id: 'capitec', name: 'Capitec', logo: '💙' },
  { id: 'investec', name: 'Investec', logo: '⚫' },
];

export function OnboardingBankScreen() {
  const { navigateTo, setDemoSettings, demoSettings } = useApp();

  const handleConnectBank = () => {
    setDemoSettings({ ...demoSettings, bankConnected: true });
    navigateTo('permission-notifications');
  };

  const handleSkip = () => {
    setDemoSettings({ ...demoSettings, bankConnected: false });
    navigateTo('permission-notifications');
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Connect Bank" showBack />
      
      <div className="flex-1 px-6 py-4 overflow-auto hide-scrollbar">
        {/* Progress */}
        <div className="flex gap-2 mb-6">
          {[1, 2, 3, 4].map((step) => (
            <div 
              key={step}
              className="flex-1 h-1 rounded-full bg-primary"
            />
          ))}
        </div>

        <h2 className="ios-title mb-2">Connect your bank</h2>
        <p className="ios-subhead text-muted-foreground mb-6">
          Automatically import transactions and track spending in real-time.
        </p>

        {/* Benefits */}
        <div className="glass-card-premium p-4 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="ios-headline">Why connect?</span>
          </div>
          <ul className="space-y-2 text-muted-foreground ios-subhead">
            <li>• Auto-import transactions</li>
            <li>• Real-time balance updates</li>
            <li>• Smart categorization</li>
            <li>• Subscription detection</li>
          </ul>
        </div>

        {/* Bank List */}
        <div className="space-y-2">
          {banks.map((bank) => (
            <button
              key={bank.id}
              onClick={handleConnectBank}
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-secondary hover:bg-muted transition-colors"
            >
              <span className="text-2xl">{bank.logo}</span>
              <span className="ios-body flex-1 text-left">{bank.name}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          ))}
        </div>

        <button className="w-full flex items-center justify-center gap-2 mt-4 py-3 text-primary ios-subhead">
          <Link2 className="w-4 h-4" />
          Don't see your bank?
        </button>
      </div>

      <div className="px-6 pb-8 pt-4 safe-bottom">
        <button onClick={handleSkip} className="w-full py-3 text-muted-foreground ios-subhead">
          Skip for now - I'll add manually
        </button>
      </div>
    </div>
  );
}
