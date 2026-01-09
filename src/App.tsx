import React from 'react';
import { AppProvider, useApp } from '@/contexts/AppContext';
import { PhoneFrame } from '@/components/PhoneFrame';
import { BottomTabBar } from '@/components/BottomTabBar';
import { ScreenMapButton, ScreenMapDrawer } from '@/components/ScreenMap';
import { ToastContainer } from '@/components/Toast';
import { OfflineBanner } from '@/components/OfflineBanner';

// Auth & Onboarding
import { SplashScreen } from '@/screens/SplashScreen';
import { WelcomeScreen } from '@/screens/WelcomeScreen';
import { LoginScreen } from '@/screens/LoginScreen';
import { SignupScreen } from '@/screens/SignupScreen';
import { OTPScreen } from '@/screens/OTPScreen';
import { SSOScreen } from '@/screens/SSOScreen';
import { KYCScreen } from '@/screens/KYCScreen';
import { OnboardingIncomeScreen } from '@/screens/OnboardingIncomeScreen';
import { OnboardingExpensesScreen } from '@/screens/OnboardingExpensesScreen';
import { OnboardingMethodScreen } from '@/screens/OnboardingMethodScreen';
import { OnboardingBankScreen } from '@/screens/OnboardingBankScreen';
import { PermissionNotificationsScreen, PermissionBiometricsScreen } from '@/screens/PermissionScreens';

// Main Screens
import { HomeScreen } from '@/screens/HomeScreen';
import { TransactionsScreen } from '@/screens/TransactionsScreen';
import { TransactionDetailScreen } from '@/screens/TransactionDetailScreen';
import { AddTransactionScreen } from '@/screens/AddTransactionScreen';
import { CategoriesManagerScreen } from '@/screens/CategoriesManagerScreen';
import { PlanScreen } from '@/screens/PlanScreen';
import { InsightsScreen } from '@/screens/InsightsScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { DemoSettingsScreen } from '@/screens/DemoSettingsScreen';
import { 
  AccountsScreen, GoalsScreen, ExportScreen, PremiumUpsellScreen, AICoachScreen,
  BillDetailScreen, MonthlyReportScreen, ForecastScreen, NotificationsSettingsScreen,
  SecurityScreen, DataControlsScreen, HelpCenterScreen, MultiCurrencyScreen, FamilySharingScreen,
  BudgetsScreen, BillsScreen, SubscriptionsScreen, SinkingFundsScreen, DebtPlannerScreen
} from '@/screens/SubScreens';

function ScreenRouter() {
  const { currentScreen, demoSettings } = useApp();
  
  const mainTabs = ['home', 'transactions', 'plan', 'insights', 'profile'];
  const showTabBar = mainTabs.includes(currentScreen);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash': return <SplashScreen />;
      case 'welcome': return <WelcomeScreen />;
      case 'login': return <LoginScreen />;
      case 'signup': return <SignupScreen />;
      case 'otp': return <OTPScreen />;
      case 'sso': return <SSOScreen />;
      case 'kyc': return <KYCScreen />;
      case 'onboarding-income': return <OnboardingIncomeScreen />;
      case 'onboarding-expenses': return <OnboardingExpensesScreen />;
      case 'onboarding-method': return <OnboardingMethodScreen />;
      case 'onboarding-bank': return <OnboardingBankScreen />;
      case 'permission-notifications': return <PermissionNotificationsScreen />;
      case 'permission-biometrics': return <PermissionBiometricsScreen />;
      case 'home': return <HomeScreen />;
      case 'transactions': return <TransactionsScreen />;
      case 'transaction-detail': return <TransactionDetailScreen />;
      case 'add-transaction': return <AddTransactionScreen />;
      case 'categories-manager': return <CategoriesManagerScreen />;
      case 'plan': return <PlanScreen />;
      case 'insights': return <InsightsScreen />;
      case 'profile': return <ProfileScreen />;
      case 'demo-settings': return <DemoSettingsScreen />;
      case 'accounts': return <AccountsScreen />;
      case 'goals': return <GoalsScreen />;
      case 'export': return <ExportScreen />;
      case 'premium-upsell': return <PremiumUpsellScreen />;
      case 'ai-coach': return <AICoachScreen />;
      case 'bill-detail': return <BillDetailScreen />;
      case 'monthly-report': return <MonthlyReportScreen />;
      case 'forecast': return <ForecastScreen />;
      case 'notifications-settings': return <NotificationsSettingsScreen />;
      case 'security': return <SecurityScreen />;
      case 'data-controls': return <DataControlsScreen />;
      case 'help-center': return <HelpCenterScreen />;
      case 'multi-currency': return <MultiCurrencyScreen />;
      case 'family-sharing': return <FamilySharingScreen />;
      case 'budgets': return <BudgetsScreen />;
      case 'bills': return <BillsScreen />;
      case 'subscriptions': return <SubscriptionsScreen />;
      case 'sinking-funds': return <SinkingFundsScreen />;
      case 'debt-planner': return <DebtPlannerScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    <div className={`relative w-full h-full ${demoSettings.darkMode ? '' : 'light-mode'}`}>
      <OfflineBanner />
      {renderScreen()}
      {showTabBar && <BottomTabBar />}
      <ToastContainer />
      <ScreenMapButton />
      <ScreenMapDrawer />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <PhoneFrame>
        <ScreenRouter />
      </PhoneFrame>
    </AppProvider>
  );
}

export default App;
