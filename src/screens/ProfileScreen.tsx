import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { 
  User, CreditCard, Bell, Shield, Database, HelpCircle, Crown, Settings, ChevronRight, 
  LogOut, Moon, Wifi, Building2, Users
} from 'lucide-react';

export function ProfileScreen() {
  const { navigateTo, demoSettings } = useApp();

  const menuItems = [
    { 
      section: 'Account',
      items: [
        { icon: CreditCard, label: 'Accounts', screen: 'accounts' as const },
        { icon: Bell, label: 'Notifications', screen: 'notifications-settings' as const },
        { icon: Shield, label: 'Security', screen: 'security' as const },
      ]
    },
    {
      section: 'Data',
      items: [
        { icon: Database, label: 'Data Controls', screen: 'data-controls' as const },
      ]
    },
    {
      section: 'Premium',
      items: [
        { icon: Crown, label: demoSettings.premium ? 'Manage Premium' : 'Upgrade to Premium', screen: 'premium-upsell' as const, highlight: !demoSettings.premium },
        ...(demoSettings.premium ? [
          { icon: Building2, label: 'Multi-Currency', screen: 'multi-currency' as const },
          { icon: Users, label: 'Family Sharing', screen: 'family-sharing' as const },
        ] : []),
      ]
    },
    {
      section: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help Center', screen: 'help-center' as const },
        { icon: Settings, label: 'Demo Settings', screen: 'demo-settings' as const },
      ]
    },
  ];

  return (
    <div className="flex flex-col h-full bg-background pb-[84px]">
      <div className="safe-top bg-background">
        <div className="px-4 py-3">
          <h1 className="ios-title-large">Profile</h1>
        </div>
      </div>

      <div className="flex-1 overflow-auto hide-scrollbar px-4 space-y-4 py-2">
        {/* Profile Card */}
        <div className="glass-card-premium p-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="ios-title">John Doe</h2>
              <p className="ios-subhead text-muted-foreground">john@example.com</p>
              {demoSettings.premium && (
                <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 bg-primary/20 text-primary rounded-full ios-caption">
                  <Crown className="w-3 h-3" />
                  Premium
                </span>
              )}
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </div>

        {/* Quick Toggles */}
        <div className="glass-card p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-muted-foreground" />
              <span className="ios-body">Dark Mode</span>
            </div>
            <button 
              className={`toggle-ios ${demoSettings.darkMode ? 'active' : ''}`}
              onClick={() => {}}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wifi className="w-5 h-5 text-muted-foreground" />
              <span className="ios-body">Bank Connected</span>
            </div>
            <span className={`ios-caption ${demoSettings.bankConnected ? 'text-success' : 'text-muted-foreground'}`}>
              {demoSettings.bankConnected ? 'Connected' : 'Not connected'}
            </span>
          </div>
        </div>

        {/* Menu Sections */}
        {menuItems.map((section) => (
          <div key={section.section}>
            <p className="ios-caption text-muted-foreground uppercase tracking-wider px-1 mb-2">
              {section.section}
            </p>
            <div className="glass-card divide-y divide-border">
              {section.items.map((item) => (
                <button
                  key={item.label}
                  onClick={() => navigateTo(item.screen)}
                  className="w-full list-item-ios"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={`w-5 h-5 ${'highlight' in item && item.highlight ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span className={`ios-body ${'highlight' in item && item.highlight ? 'text-primary font-medium' : ''}`}>
                      {item.label}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout */}
        <button 
          onClick={() => navigateTo('welcome', true)}
          className="w-full flex items-center justify-center gap-2 py-4 text-destructive"
        >
          <LogOut className="w-5 h-5" />
          <span className="ios-body">Log Out</span>
        </button>

        <div className="text-center py-4">
          <p className="ios-caption text-muted-foreground">PayPlan v1.0.0</p>
        </div>
      </div>
    </div>
  );
}
