import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { formatCurrency, accounts, goals, monthlyStats, bills } from '@/data/mockData';
import { Plus, RefreshCw, Check, Crown, Sparkles, Download, Trash2, ChevronRight, Send } from 'lucide-react';

// Accounts Screen
export function AccountsScreen() {
  const { showToast } = useApp();
  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Accounts" showBack rightAction={<button className="p-2"><Plus className="w-5 h-5 text-primary" /></button>} />
      <div className="flex-1 overflow-auto hide-scrollbar px-4 py-4 space-y-3">
        {accounts.map((acc) => (
          <div key={acc.id} className="glass-card p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="ios-body font-medium">{acc.name}</span>
              {acc.isConnected && <RefreshCw className="w-4 h-4 text-muted-foreground" />}
            </div>
            <p className={`text-2xl font-bold mono-numbers ${acc.balance < 0 ? 'text-destructive' : ''}`}>{formatCurrency(acc.balance)}</p>
            <p className="ios-caption text-muted-foreground mt-1">{acc.institution} • {acc.isConnected ? `Synced ${acc.lastSync}` : 'Manual'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Goals Screen
export function GoalsScreen() {
  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Goals" showBack rightAction={<button className="p-2"><Plus className="w-5 h-5 text-primary" /></button>} />
      <div className="flex-1 overflow-auto hide-scrollbar px-4 py-4 space-y-4">
        {goals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          return (
            <div key={goal.id} className="glass-card-premium p-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{goal.icon}</span>
                <div className="flex-1">
                  <p className="ios-headline">{goal.name}</p>
                  <p className="ios-caption text-muted-foreground">Target: {goal.deadline}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="ios-subhead">{formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}</span>
                <span className="ios-caption text-primary font-medium">{Math.round(progress)}%</span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-primary-glow rounded-full" style={{ width: `${progress}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Export Screen
export function ExportScreen() {
  const { showToast } = useApp();
  const handleExport = (type: string) => showToast('success', `${type} export started. Check your downloads.`);
  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Export Data" showBack />
      <div className="flex-1 px-4 py-4 space-y-4">
        <button onClick={() => handleExport('PDF')} className="w-full glass-card p-4 flex items-center gap-3">
          <Download className="w-6 h-6 text-primary" />
          <div className="text-left flex-1"><p className="ios-body">Export PDF Report</p><p className="ios-caption text-muted-foreground">Complete monthly summary</p></div>
        </button>
        <button onClick={() => handleExport('CSV')} className="w-full glass-card p-4 flex items-center gap-3">
          <Download className="w-6 h-6 text-primary" />
          <div className="text-left flex-1"><p className="ios-body">Export CSV</p><p className="ios-caption text-muted-foreground">All transactions as spreadsheet</p></div>
        </button>
      </div>
    </div>
  );
}

// Premium Upsell Screen
export function PremiumUpsellScreen() {
  const { setDemoSettings, demoSettings, showToast, goBack } = useApp();
  const features = [
    { free: 'Up to 3 budgets', premium: 'Unlimited budgets' },
    { free: 'Basic insights', premium: 'AI-powered insights' },
    { free: 'Manual entry only', premium: 'Bank sync + auto-categorize' },
    { free: '—', premium: 'AI Coach chat' },
    { free: '—', premium: 'Multi-currency support' },
    { free: '—', premium: 'Family sharing' },
  ];
  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Premium" showBack />
      <div className="flex-1 overflow-auto hide-scrollbar px-4 py-4 space-y-6">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Crown className="w-10 h-10 text-primary" />
          </div>
          <h2 className="ios-title-large mb-2">Upgrade to Premium</h2>
          <p className="ios-subhead text-muted-foreground">Unlock the full power of PayPlan</p>
        </div>
        <div className="glass-card overflow-hidden">
          <div className="grid grid-cols-3 text-center border-b border-border">
            <div className="p-3 ios-caption text-muted-foreground">Feature</div>
            <div className="p-3 ios-caption text-muted-foreground">Free</div>
            <div className="p-3 ios-caption text-primary font-medium">Premium</div>
          </div>
          {features.map((f, i) => (
            <div key={i} className="grid grid-cols-3 text-center border-b border-border last:border-0">
              <div className="p-3 ios-caption text-left">{f.premium.replace('Unlimited ', '').replace('AI-powered ', '')}</div>
              <div className="p-3 ios-caption text-muted-foreground">{f.free}</div>
              <div className="p-3 ios-caption text-primary">{f.premium}</div>
            </div>
          ))}
        </div>
        <div className="glass-card-glow p-4 text-center">
          <p className="ios-caption text-muted-foreground mb-1">Premium Plan</p>
          <p className="text-3xl font-bold">R99<span className="ios-subhead text-muted-foreground">/month</span></p>
          <p className="ios-caption text-muted-foreground">or R799/year (save 33%)</p>
        </div>
      </div>
      <div className="px-4 pb-8 pt-4 safe-bottom">
        <button onClick={() => { setDemoSettings({...demoSettings, premium: true}); showToast('success', 'Premium activated!'); goBack(); }} className="w-full btn-primary-glow">Start Free Trial</button>
        <button className="w-full mt-3 py-3 text-muted-foreground ios-subhead">Restore Purchases</button>
      </div>
    </div>
  );
}

// AI Coach Screen
export function AICoachScreen() {
  const { demoSettings, navigateTo } = useApp();
  const [message, setMessage] = React.useState('');
  if (!demoSettings.premium) { navigateTo('premium-upsell'); return null; }
  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="AI Coach" showBack />
      <div className="flex-1 overflow-auto hide-scrollbar px-4 py-4">
        <div className="glass-card-premium p-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center"><Sparkles className="w-5 h-5 text-primary" /></div>
            <div className="flex-1">
              <p className="ios-subhead">Hi! I'm your PayPlan AI Coach. I can help you optimize your finances, answer questions about budgeting, and provide personalized recommendations. What would you like to know?</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {['How can I save more?', 'Analyze my spending', 'Debt payoff strategy', 'Budget tips'].map((s) => (
            <button key={s} className="px-3 py-2 bg-secondary rounded-full ios-caption">{s}</button>
          ))}
        </div>
      </div>
      <div className="px-4 pb-8 pt-4 safe-bottom">
        <div className="flex gap-2">
          <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask anything..." className="flex-1 input-ios" />
          <button className="p-3 bg-primary rounded-xl"><Send className="w-5 h-5 text-primary-foreground" /></button>
        </div>
      </div>
    </div>
  );
}

// Simple placeholder screens
export function BillDetailScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Bill Details" showBack /><div className="flex-1 flex items-center justify-center"><p className="text-muted-foreground">Bill details view</p></div></div>; }
export function MonthlyReportScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Monthly Report" showBack /><div className="flex-1 px-4 py-4"><div className="glass-card p-4 mb-4"><p className="ios-headline mb-2">January 2024 Summary</p><p className="text-2xl font-bold text-success mb-1">+{formatCurrency(monthlyStats.totalIncome - monthlyStats.totalExpenses)}</p><p className="ios-caption text-muted-foreground">Net savings this month</p></div></div></div>; }
export function ForecastScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Forecast" showBack /><div className="flex-1 flex items-center justify-center"><p className="text-muted-foreground">Advanced forecasting</p></div></div>; }
export function NotificationsSettingsScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Notifications" showBack /><div className="flex-1 px-4 py-4"><div className="glass-card divide-y divide-border">{['Bill Reminders', 'Budget Alerts', 'Weekly Summary', 'Tips & Insights'].map(n => <div key={n} className="list-item-ios"><span>{n}</span><div className="toggle-ios active" /></div>)}</div></div></div>; }
export function SecurityScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Security" showBack /><div className="flex-1 px-4 py-4"><div className="glass-card divide-y divide-border">{['Face ID', 'Change Password', 'Two-Factor Auth'].map(n => <div key={n} className="list-item-ios"><span>{n}</span><ChevronRight className="w-4 h-4 text-muted-foreground" /></div>)}</div></div></div>; }
export function DataControlsScreen() { const { showToast } = useApp(); return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Data Controls" showBack /><div className="flex-1 px-4 py-4 space-y-4"><button onClick={() => showToast('info', 'Import started')} className="w-full glass-card p-4 text-left"><p className="ios-body">Import Data</p></button><button onClick={() => showToast('info', 'Export started')} className="w-full glass-card p-4 text-left"><p className="ios-body">Export All Data</p></button><button className="w-full glass-card p-4 text-left text-destructive"><p className="ios-body">Delete Account</p></button></div></div>; }
export function HelpCenterScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Help Center" showBack /><div className="flex-1 px-4 py-4"><div className="glass-card divide-y divide-border">{['Getting Started', 'FAQs', 'Contact Support', 'Report a Bug'].map(n => <div key={n} className="list-item-ios"><span>{n}</span><ChevronRight className="w-4 h-4 text-muted-foreground" /></div>)}</div></div></div>; }
export function MultiCurrencyScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Multi-Currency" showBack /><div className="flex-1 px-4 py-4"><p className="ios-subhead text-muted-foreground mb-4">Manage accounts in multiple currencies. ZAR remains your default display currency.</p><div className="glass-card divide-y divide-border">{[{c:'ZAR',f:'🇿🇦',d:true},{c:'USD',f:'🇺🇸'},{c:'EUR',f:'🇪🇺'},{c:'GBP',f:'🇬🇧'}].map(x=><div key={x.c} className="list-item-ios"><div className="flex items-center gap-2"><span>{x.f}</span><span>{x.c}</span></div>{x.d?<Check className="w-4 h-4 text-primary"/>:<Plus className="w-4 h-4 text-muted-foreground"/>}</div>)}</div></div></div>; }
export function FamilySharingScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Family Sharing" showBack /><div className="flex-1 px-4 py-4 space-y-4"><div className="glass-card p-4 text-center"><p className="ios-headline mb-2">Share with family</p><p className="ios-subhead text-muted-foreground mb-4">Invite family members to collaborate on budgets</p><button className="btn-primary-glow">Invite Member</button></div></div></div>; }
export function BudgetsScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Budgets" showBack /><div className="flex-1 flex items-center justify-center"><p className="text-muted-foreground">Manage budgets</p></div></div>; }
export function BillsScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Bills" showBack /><div className="flex-1 flex items-center justify-center"><p className="text-muted-foreground">Manage bills</p></div></div>; }
export function SubscriptionsScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Subscriptions" showBack /><div className="flex-1 flex items-center justify-center"><p className="text-muted-foreground">Manage subscriptions</p></div></div>; }
export function SinkingFundsScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Sinking Funds" showBack /><div className="flex-1 flex items-center justify-center"><p className="text-muted-foreground">Manage sinking funds</p></div></div>; }
export function DebtPlannerScreen() { return <div className="flex flex-col h-full bg-background"><ScreenHeader title="Debt Planner" showBack /><div className="flex-1 flex items-center justify-center"><p className="text-muted-foreground">Debt payoff planner</p></div></div>; }
