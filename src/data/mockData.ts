// South African Mock Data with ZAR currency

export const formatCurrency = (amount: number): string => {
  return `R ${amount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const formatCurrencyShort = (amount: number): string => {
  if (amount >= 1000000) {
    return `R ${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `R ${(amount / 1000).toFixed(1)}K`;
  }
  return `R ${amount.toFixed(0)}`;
};

export interface Transaction {
  id: string;
  merchant: string;
  category: string;
  categoryIcon: string;
  amount: number;
  date: string;
  time: string;
  isIncome: boolean;
  isRecurring?: boolean;
  tags?: string[];
  notes?: string;
  account: string;
}

export interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  category: string;
  isPaid: boolean;
  isRecurring: boolean;
  frequency: 'weekly' | 'monthly' | 'yearly';
  icon: string;
}

export interface Budget {
  id: string;
  name: string;
  category: string;
  icon: string;
  allocated: number;
  spent: number;
  color: string;
}

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  billingDate: string;
  frequency: 'monthly' | 'yearly';
  icon: string;
  isActive: boolean;
}

export interface SinkingFund {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  icon: string;
  color: string;
}

export interface Debt {
  id: string;
  name: string;
  totalAmount: number;
  remainingAmount: number;
  interestRate: number;
  minimumPayment: number;
  dueDate: string;
}

export interface Account {
  id: string;
  name: string;
  type: 'cheque' | 'savings' | 'credit' | 'investment';
  balance: number;
  institution: string;
  isConnected: boolean;
  lastSync?: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  icon: string;
}

// Mock Transactions
export const transactions: Transaction[] = [
  { id: '1', merchant: 'Woolworths Food', category: 'Groceries', categoryIcon: '🛒', amount: 1245.50, date: '2024-01-15', time: '14:32', isIncome: false, account: 'FNB Cheque', tags: ['essentials'] },
  { id: '2', merchant: 'Checkers', category: 'Groceries', categoryIcon: '🛒', amount: 892.30, date: '2024-01-15', time: '10:15', isIncome: false, account: 'FNB Cheque' },
  { id: '3', merchant: 'Uber', category: 'Transport', categoryIcon: '🚗', amount: 156.00, date: '2024-01-14', time: '18:45', isIncome: false, account: 'FNB Cheque' },
  { id: '4', merchant: 'Salary - TechCorp', category: 'Income', categoryIcon: '💰', amount: 45000.00, date: '2024-01-14', time: '00:00', isIncome: true, account: 'FNB Cheque', isRecurring: true },
  { id: '5', merchant: 'Netflix', category: 'Entertainment', categoryIcon: '🎬', amount: 199.00, date: '2024-01-13', time: '00:00', isIncome: false, account: 'FNB Cheque', isRecurring: true },
  { id: '6', merchant: 'Spotify', category: 'Entertainment', categoryIcon: '🎵', amount: 79.99, date: '2024-01-13', time: '00:00', isIncome: false, account: 'FNB Cheque', isRecurring: true },
  { id: '7', merchant: 'Engen', category: 'Transport', categoryIcon: '⛽', amount: 950.00, date: '2024-01-12', time: '07:30', isIncome: false, account: 'FNB Cheque' },
  { id: '8', merchant: 'Takealot', category: 'Shopping', categoryIcon: '📦', amount: 1599.00, date: '2024-01-12', time: '12:20', isIncome: false, account: 'Standard Bank Credit' },
  { id: '9', merchant: 'MTN Airtime', category: 'Utilities', categoryIcon: '📱', amount: 500.00, date: '2024-01-11', time: '09:00', isIncome: false, account: 'FNB Cheque' },
  { id: '10', merchant: 'Steers', category: 'Dining', categoryIcon: '🍔', amount: 185.50, date: '2024-01-11', time: '13:15', isIncome: false, account: 'FNB Cheque' },
  { id: '11', merchant: 'Pick n Pay', category: 'Groceries', categoryIcon: '🛒', amount: 678.90, date: '2024-01-10', time: '16:45', isIncome: false, account: 'FNB Cheque' },
  { id: '12', merchant: 'Vodacom', category: 'Utilities', categoryIcon: '📱', amount: 899.00, date: '2024-01-10', time: '00:00', isIncome: false, account: 'FNB Cheque', isRecurring: true },
  { id: '13', merchant: 'Freelance Payment', category: 'Income', categoryIcon: '💰', amount: 8500.00, date: '2024-01-09', time: '15:00', isIncome: true, account: 'FNB Cheque' },
  { id: '14', merchant: 'Spur', category: 'Dining', categoryIcon: '🍽️', amount: 456.00, date: '2024-01-09', time: '19:30', isIncome: false, account: 'FNB Cheque' },
  { id: '15', merchant: 'Discovery Gym', category: 'Health', categoryIcon: '💪', amount: 599.00, date: '2024-01-08', time: '00:00', isIncome: false, account: 'FNB Cheque', isRecurring: true },
];

// Mock Bills
export const bills: Bill[] = [
  { id: '1', name: 'Eskom Electricity', amount: 1850.00, dueDate: '2024-01-20', category: 'Utilities', isPaid: false, isRecurring: true, frequency: 'monthly', icon: '⚡' },
  { id: '2', name: 'City of Cape Town Water', amount: 450.00, dueDate: '2024-01-22', category: 'Utilities', isPaid: false, isRecurring: true, frequency: 'monthly', icon: '💧' },
  { id: '3', name: 'FNB Home Loan', amount: 12500.00, dueDate: '2024-01-25', category: 'Housing', isPaid: false, isRecurring: true, frequency: 'monthly', icon: '🏠' },
  { id: '4', name: 'Discovery Medical Aid', amount: 3200.00, dueDate: '2024-01-01', category: 'Health', isPaid: true, isRecurring: true, frequency: 'monthly', icon: '🏥' },
  { id: '5', name: 'Car Insurance', amount: 1150.00, dueDate: '2024-01-01', category: 'Insurance', isPaid: true, isRecurring: true, frequency: 'monthly', icon: '🚗' },
  { id: '6', name: 'DSTV Premium', amount: 869.00, dueDate: '2024-01-15', category: 'Entertainment', isPaid: true, isRecurring: true, frequency: 'monthly', icon: '📺' },
];

// Mock Budgets
export const budgets: Budget[] = [
  { id: '1', name: 'Groceries', category: 'groceries', icon: '🛒', allocated: 6000, spent: 2816.70, color: '#10b981' },
  { id: '2', name: 'Transport', category: 'transport', icon: '🚗', allocated: 3000, spent: 1106.00, color: '#3b82f6' },
  { id: '3', name: 'Dining Out', category: 'dining', icon: '🍽️', allocated: 2000, spent: 641.50, color: '#f59e0b' },
  { id: '4', name: 'Entertainment', category: 'entertainment', icon: '🎬', allocated: 1500, spent: 1147.99, color: '#8b5cf6' },
  { id: '5', name: 'Shopping', category: 'shopping', icon: '🛍️', allocated: 2500, spent: 1599.00, color: '#ec4899' },
  { id: '6', name: 'Utilities', category: 'utilities', icon: '📱', allocated: 4000, spent: 1399.00, color: '#06b6d4' },
];

// Mock Subscriptions
export const subscriptions: Subscription[] = [
  { id: '1', name: 'Netflix', amount: 199.00, billingDate: '2024-01-13', frequency: 'monthly', icon: '🎬', isActive: true },
  { id: '2', name: 'Spotify', amount: 79.99, billingDate: '2024-01-13', frequency: 'monthly', icon: '🎵', isActive: true },
  { id: '3', name: 'Showmax', amount: 99.00, billingDate: '2024-01-18', frequency: 'monthly', icon: '📺', isActive: true },
  { id: '4', name: 'Apple iCloud', amount: 49.99, billingDate: '2024-01-05', frequency: 'monthly', icon: '☁️', isActive: true },
  { id: '5', name: 'Microsoft 365', amount: 1299.00, billingDate: '2024-03-15', frequency: 'yearly', icon: '💻', isActive: true },
];

// Mock Sinking Funds
export const sinkingFunds: SinkingFund[] = [
  { id: '1', name: 'Holiday Fund', targetAmount: 25000, currentAmount: 12500, targetDate: '2024-12-01', icon: '✈️', color: '#3b82f6' },
  { id: '2', name: 'Emergency Fund', targetAmount: 50000, currentAmount: 35000, targetDate: '2024-06-01', icon: '🛡️', color: '#10b981' },
  { id: '3', name: 'New Car', targetAmount: 150000, currentAmount: 45000, targetDate: '2025-12-01', icon: '🚗', color: '#f59e0b' },
  { id: '4', name: 'Home Repairs', targetAmount: 30000, currentAmount: 8500, targetDate: '2024-08-01', icon: '🔧', color: '#8b5cf6' },
];

// Mock Debts
export const debts: Debt[] = [
  { id: '1', name: 'Home Loan', totalAmount: 1500000, remainingAmount: 1250000, interestRate: 11.25, minimumPayment: 12500, dueDate: '2024-01-25' },
  { id: '2', name: 'Car Finance', totalAmount: 280000, remainingAmount: 145000, interestRate: 12.5, minimumPayment: 5800, dueDate: '2024-01-28' },
  { id: '3', name: 'Credit Card', totalAmount: 50000, remainingAmount: 18500, interestRate: 21.75, minimumPayment: 925, dueDate: '2024-01-15' },
];

// Mock Accounts
export const accounts: Account[] = [
  { id: '1', name: 'FNB Cheque', type: 'cheque', balance: 24567.89, institution: 'First National Bank', isConnected: true, lastSync: '2 min ago' },
  { id: '2', name: 'FNB Savings', type: 'savings', balance: 85000.00, institution: 'First National Bank', isConnected: true, lastSync: '2 min ago' },
  { id: '3', name: 'Standard Bank Credit', type: 'credit', balance: -18500.00, institution: 'Standard Bank', isConnected: true, lastSync: '5 min ago' },
  { id: '4', name: 'Allan Gray Investment', type: 'investment', balance: 156789.00, institution: 'Allan Gray', isConnected: false },
];

// Mock Goals
export const goals: Goal[] = [
  { id: '1', name: 'Emergency Fund', targetAmount: 50000, currentAmount: 35000, deadline: '2024-06-01', icon: '🛡️' },
  { id: '2', name: 'Bali Trip', targetAmount: 25000, currentAmount: 12500, deadline: '2024-12-01', icon: '✈️' },
  { id: '3', name: 'New MacBook', targetAmount: 45000, currentAmount: 15000, deadline: '2024-09-01', icon: '💻' },
];

// Categories
export const categories = [
  { id: '1', name: 'Groceries', icon: '🛒', color: '#10b981' },
  { id: '2', name: 'Transport', icon: '🚗', color: '#3b82f6' },
  { id: '3', name: 'Dining', icon: '🍽️', color: '#f59e0b' },
  { id: '4', name: 'Entertainment', icon: '🎬', color: '#8b5cf6' },
  { id: '5', name: 'Shopping', icon: '🛍️', color: '#ec4899' },
  { id: '6', name: 'Utilities', icon: '📱', color: '#06b6d4' },
  { id: '7', name: 'Health', icon: '💪', color: '#ef4444' },
  { id: '8', name: 'Housing', icon: '🏠', color: '#14b8a6' },
  { id: '9', name: 'Insurance', icon: '🛡️', color: '#6366f1' },
  { id: '10', name: 'Income', icon: '💰', color: '#22c55e' },
];

// Stats
export const monthlyStats = {
  availableToSpend: 18234.50,
  billsRemaining: 14800.00,
  savingsProgress: 70,
  totalIncome: 53500.00,
  totalExpenses: 35265.50,
  payPlanScore: 785,
  scoreChange: +12,
};

// Category breakdown for charts
export const categoryBreakdown = [
  { name: 'Groceries', value: 2816.70, color: '#10b981' },
  { name: 'Housing', value: 12500, color: '#14b8a6' },
  { name: 'Transport', value: 1106.00, color: '#3b82f6' },
  { name: 'Utilities', value: 1399.00, color: '#06b6d4' },
  { name: 'Entertainment', value: 1147.99, color: '#8b5cf6' },
  { name: 'Dining', value: 641.50, color: '#f59e0b' },
  { name: 'Shopping', value: 1599.00, color: '#ec4899' },
  { name: 'Health', value: 3799.00, color: '#ef4444' },
];

// Weekly trend data
export const weeklyTrend = [
  { day: 'Mon', amount: 1245.50 },
  { day: 'Tue', amount: 892.30 },
  { day: 'Wed', amount: 156.00 },
  { day: 'Thu', amount: 2748.99 },
  { day: 'Fri', amount: 1678.90 },
  { day: 'Sat', amount: 456.00 },
  { day: 'Sun', amount: 599.00 },
];

// Insights
export const smartInsights = [
  {
    id: '1',
    type: 'warning' as const,
    title: 'Entertainment budget at 77%',
    message: 'You\'ve spent R1,148 of your R1,500 entertainment budget with 15 days left.',
    action: 'Adjust Budget',
    actionScreen: 'budgets' as const,
  },
  {
    id: '2',
    type: 'success' as const,
    title: 'Great savings rate!',
    message: 'You\'re saving 34% of your income this month, above your 25% target.',
    action: 'View Goals',
    actionScreen: 'goals' as const,
  },
  {
    id: '3',
    type: 'info' as const,
    title: 'Bill reminder',
    message: 'Eskom electricity (R1,850) is due in 5 days.',
    action: 'View Bill',
    actionScreen: 'bills' as const,
  },
  {
    id: '4',
    type: 'warning' as const,
    title: 'Subscription creep detected',
    message: 'Your subscription spending increased 15% in the last 3 months.',
    action: 'Review Subscriptions',
    actionScreen: 'subscriptions' as const,
  },
];

// AI Coach Messages
export const aiCoachMessages = [
  { id: '1', role: 'assistant' as const, content: 'Hi! I\'m your PayPlan AI Coach. I can help you optimize your finances, answer questions about budgeting, and provide personalized recommendations. What would you like to know?' },
];

export const aiSuggestions = [
  'How can I save more?',
  'Analyze my spending',
  'Debt payoff strategy',
  'Budget recommendations',
];
