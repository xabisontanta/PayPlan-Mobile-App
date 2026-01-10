import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define Budget interface here to avoid circular dependency
export interface Budget {
  id: string;
  name: string;
  category: string;
  icon: string;
  allocated: number;
  spent: number;
  color: string;
}

// Initial budgets data
const initialBudgets: Budget[] = [
  { id: '1', name: 'Groceries', category: 'groceries', icon: '🛒', allocated: 6000, spent: 2816.70, color: '#10b981' },
  { id: '2', name: 'Transport', category: 'transport', icon: '🚗', allocated: 3000, spent: 1106.00, color: '#3b82f6' },
  { id: '3', name: 'Dining Out', category: 'dining', icon: '🍽️', allocated: 2000, spent: 641.50, color: '#f59e0b' },
  { id: '4', name: 'Entertainment', category: 'entertainment', icon: '🎬', allocated: 1500, spent: 1147.99, color: '#8b5cf6' },
  { id: '5', name: 'Shopping', category: 'shopping', icon: '🛍️', allocated: 2500, spent: 1599.00, color: '#ec4899' },
  { id: '6', name: 'Utilities', category: 'utilities', icon: '📱', allocated: 4000, spent: 1399.00, color: '#06b6d4' },
];

export type Screen = 
  // Auth & Onboarding
  | 'splash' | 'welcome' | 'login' | 'signup' | 'otp' | 'sso' | 'kyc'
  | 'onboarding-income' | 'onboarding-expenses' | 'onboarding-method' | 'onboarding-bank'
  | 'permission-notifications' | 'permission-biometrics'
  // Main Tabs
  | 'home' | 'transactions' | 'plan' | 'insights' | 'profile'
  // Sub-screens
  | 'transaction-detail' | 'add-transaction' | 'categories-manager'
  | 'budgets' | 'bills' | 'bill-detail' | 'subscriptions' | 'sinking-funds' | 'debt-planner'
  | 'monthly-report' | 'forecast' | 'goals' | 'export'
  | 'accounts' | 'notifications-settings' | 'security' | 'data-controls' | 'help-center' | 'premium-upsell'
  | 'demo-settings' | 'ai-coach'
  // Multi-currency / Family (Premium)
  | 'multi-currency' | 'family-sharing';

interface DemoSettings {
  darkMode: boolean;
  premium: boolean;
  bankConnected: boolean;
  offline: boolean;
}

interface Toast {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  currentScreen: Screen;
  screenHistory: Screen[];
  navigateTo: (screen: Screen, replace?: boolean) => void;
  goBack: () => void;
  activeTab: 'home' | 'transactions' | 'plan' | 'insights' | 'profile';
  setActiveTab: (tab: 'home' | 'transactions' | 'plan' | 'insights' | 'profile') => void;
  demoSettings: DemoSettings;
  setDemoSettings: React.Dispatch<React.SetStateAction<DemoSettings>>;
  showScreenMap: boolean;
  setShowScreenMap: (show: boolean) => void;
  toasts: Toast[];
  showToast: (type: Toast['type'], message: string) => void;
  removeToast: (id: string) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  showBottomSheet: string | null;
  setShowBottomSheet: (sheet: string | null) => void;
  // Budget management
  budgetList: Budget[];
  updateBudget: (id: string, updates: Partial<Budget>) => void;
  addBudget: (budget: Omit<Budget, 'id' | 'spent'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [screenHistory, setScreenHistory] = useState<Screen[]>(['splash']);
  const [activeTab, setActiveTab] = useState<'home' | 'transactions' | 'plan' | 'insights' | 'profile'>('home');
  const [demoSettings, setDemoSettings] = useState<DemoSettings>({
    darkMode: true,
    premium: true,
    bankConnected: true,
    offline: false,
  });
  const [showScreenMap, setShowScreenMap] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showBottomSheet, setShowBottomSheet] = useState<string | null>(null);
  const [budgetList, setBudgetList] = useState<Budget[]>(initialBudgets);

  const updateBudget = (id: string, updates: Partial<Budget>) => {
    setBudgetList(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const addBudget = (budget: Omit<Budget, 'id' | 'spent'>) => {
    const newBudget: Budget = {
      ...budget,
      id: Date.now().toString(),
      spent: 0,
    };
    setBudgetList(prev => [...prev, newBudget]);
  };

  const navigateTo = (screen: Screen, replace = false) => {
    if (replace) {
      setScreenHistory([screen]);
    } else {
      setScreenHistory(prev => [...prev, screen]);
    }
    setCurrentScreen(screen);
    
    // Update active tab if navigating to main tab
    if (['home', 'transactions', 'plan', 'insights', 'profile'].includes(screen)) {
      setActiveTab(screen as any);
    }
  };

  const goBack = () => {
    if (screenHistory.length > 1) {
      const newHistory = screenHistory.slice(0, -1);
      setScreenHistory(newHistory);
      setCurrentScreen(newHistory[newHistory.length - 1]);
    }
  };

  const showToast = (type: Toast['type'], message: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => removeToast(id), 3000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <AppContext.Provider value={{
      currentScreen,
      screenHistory,
      navigateTo,
      goBack,
      activeTab,
      setActiveTab,
      demoSettings,
      setDemoSettings,
      showScreenMap,
      setShowScreenMap,
      toasts,
      showToast,
      removeToast,
      isLoading,
      setIsLoading,
      showBottomSheet,
      setShowBottomSheet,
      budgetList,
      updateBudget,
      addBudget,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
