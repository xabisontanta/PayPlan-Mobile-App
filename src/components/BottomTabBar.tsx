import React from 'react';
import { Home, ArrowLeftRight, Calendar, BarChart3, User } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

const tabs = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'plan', label: 'Plan', icon: Calendar },
  { id: 'insights', label: 'Insights', icon: BarChart3 },
  { id: 'profile', label: 'Profile', icon: User },
] as const;

export function BottomTabBar() {
  const { activeTab, setActiveTab, navigateTo } = useApp();

  const handleTabPress = (tabId: typeof tabs[number]['id']) => {
    setActiveTab(tabId);
    navigateTo(tabId);
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 tab-bar h-[84px] safe-bottom z-40">
      <div className="flex items-start justify-around pt-2 px-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => handleTabPress(tab.id)}
              className="flex flex-col items-center gap-1 py-1 px-3 transition-colors"
            >
              <Icon 
                className={`w-6 h-6 transition-colors ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`ios-caption2 transition-colors ${
                isActive ? 'text-primary font-medium' : 'text-muted-foreground'
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
