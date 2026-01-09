import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Moon, Crown, Building2, Wifi } from 'lucide-react';

export function DemoSettingsScreen() {
  const { demoSettings, setDemoSettings } = useApp();

  const toggles = [
    {
      id: 'darkMode',
      label: 'Dark Mode',
      description: 'Toggle between dark and light theme',
      icon: Moon,
      value: demoSettings.darkMode,
      onChange: () => setDemoSettings({ ...demoSettings, darkMode: !demoSettings.darkMode }),
    },
    {
      id: 'premium',
      label: 'Premium',
      description: 'Enable premium features like AI Coach',
      icon: Crown,
      value: demoSettings.premium,
      onChange: () => setDemoSettings({ ...demoSettings, premium: !demoSettings.premium }),
    },
    {
      id: 'bankConnected',
      label: 'Bank Connected',
      description: 'Simulate connected bank account',
      icon: Building2,
      value: demoSettings.bankConnected,
      onChange: () => setDemoSettings({ ...demoSettings, bankConnected: !demoSettings.bankConnected }),
    },
    {
      id: 'offline',
      label: 'Offline Mode',
      description: 'Show offline banner',
      icon: Wifi,
      value: demoSettings.offline,
      onChange: () => setDemoSettings({ ...demoSettings, offline: !demoSettings.offline }),
    },
  ];

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Demo Settings" showBack />

      <div className="flex-1 overflow-auto hide-scrollbar px-4 py-4">
        <p className="ios-subhead text-muted-foreground mb-6">
          These toggles control demo states for testing different app scenarios.
        </p>

        <div className="glass-card divide-y divide-border">
          {toggles.map((toggle) => (
            <div key={toggle.id} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <toggle.icon className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="ios-body">{toggle.label}</p>
                    <p className="ios-caption text-muted-foreground">{toggle.description}</p>
                  </div>
                </div>
                <button
                  onClick={toggle.onChange}
                  className={`toggle-ios shrink-0 ${toggle.value ? 'active' : ''}`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-xl bg-primary/10 border border-primary/20">
          <p className="ios-subhead text-primary font-medium mb-1">💡 Tip</p>
          <p className="ios-caption text-muted-foreground">
            Use the bug icon button to open the Screen Map and jump directly to any screen in the app.
          </p>
        </div>
      </div>
    </div>
  );
}
