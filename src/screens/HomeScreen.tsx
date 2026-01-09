import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ChevronLeft, ChevronRight, Plus, Bell, ArrowUpRight, ArrowDownRight, HelpCircle, Calendar, Zap, CreditCard, PiggyBank } from 'lucide-react';
import { formatCurrency, monthlyStats, bills, categoryBreakdown, weeklyTrend, smartInsights, transactions } from '@/data/mockData';

export function HomeScreen() {
  const { navigateTo, demoSettings, showToast } = useApp();
  const [currentMonth, setCurrentMonth] = useState('January 2024');

  const upcomingBills = bills.filter(b => !b.isPaid).slice(0, 3);
  const recentTransactions = transactions.slice(0, 3);

  return (
    <div className="flex flex-col h-full bg-background pb-[84px]">
      {/* Header */}
      <div className="safe-top bg-background sticky top-0 z-20">
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="ios-caption text-muted-foreground">Good morning</p>
            <h1 className="ios-title">Welcome back 👋</h1>
          </div>
          <button 
            onClick={() => navigateTo('notifications-settings')}
            className="relative p-2"
          >
            <Bell className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-destructive rounded-full" />
          </button>
        </div>
        
        {/* Month Selector */}
        <div className="flex items-center justify-center gap-4 py-2">
          <button className="p-2">
            <ChevronLeft className="w-5 h-5 text-muted-foreground" />
          </button>
          <span className="ios-headline min-w-[140px] text-center">{currentMonth}</span>
          <button className="p-2">
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto hide-scrollbar px-4 space-y-4">
        {/* Stat Cards */}
        <div className="space-y-3">
          {/* Available to Spend */}
          <div className="glass-card-glow emerald-edge p-4">
            <p className="ios-caption text-muted-foreground mb-1">Available to Spend</p>
            <p className="text-3xl font-bold mono-numbers">{formatCurrency(monthlyStats.availableToSpend)}</p>
            <div className="flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-4 h-4 text-success" />
              <span className="ios-caption text-success">R2,340 more than last month</span>
            </div>
          </div>

          {/* Bills & Savings Row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-card-premium emerald-edge p-4">
              <p className="ios-caption text-muted-foreground mb-1">Bills Remaining</p>
              <p className="text-xl font-bold mono-numbers">{formatCurrency(monthlyStats.billsRemaining)}</p>
              <p className="ios-caption2 text-muted-foreground mt-1">3 bills due</p>
            </div>
            <div className="glass-card-premium emerald-edge p-4">
              <p className="ios-caption text-muted-foreground mb-1">Savings Progress</p>
              <p className="text-xl font-bold mono-numbers">{monthlyStats.savingsProgress}%</p>
              <div className="h-1.5 bg-muted rounded-full mt-2">
                <div 
                  className="h-full bg-primary rounded-full transition-all" 
                  style={{ width: `${monthlyStats.savingsProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* PayPlan Score */}
        <div className="glass-card-premium p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="ios-headline">PayPlan Score</span>
              <button onClick={() => showToast('info', 'Your score is based on spending habits, bill payments, and savings rate.')}>
                <HelpCircle className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
            <span className={`ios-caption font-medium ${monthlyStats.scoreChange > 0 ? 'text-success' : 'text-destructive'}`}>
              {monthlyStats.scoreChange > 0 ? '+' : ''}{monthlyStats.scoreChange} pts
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            {/* Score Ring */}
            <div className="relative w-24 h-24">
              <svg className="w-24 h-24 -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="42"
                  fill="none"
                  stroke="hsl(var(--muted))"
                  strokeWidth="8"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="42"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${(monthlyStats.payPlanScore / 850) * 264} 264`}
                  className="drop-shadow-[0_0_8px_hsl(var(--primary))]"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold mono-numbers">{monthlyStats.payPlanScore}</span>
                <span className="ios-caption2 text-muted-foreground">/ 850</span>
              </div>
            </div>
            
            <div className="flex-1">
              <p className="ios-subhead text-primary font-medium mb-1">Excellent!</p>
              <p className="ios-caption text-muted-foreground">
                You're in the top 15% of PayPlan users. Keep it up!
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: Plus, label: 'Add', action: () => navigateTo('add-transaction') },
            { icon: Calendar, label: 'Bills', action: () => navigateTo('bills') },
            { icon: PiggyBank, label: 'Goals', action: () => navigateTo('goals') },
            { icon: Zap, label: 'AI Coach', action: () => demoSettings.premium ? navigateTo('ai-coach') : navigateTo('premium-upsell') },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary hover:bg-muted transition-colors"
            >
              <item.icon className="w-6 h-6 text-primary" />
              <span className="ios-caption">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Upcoming Bills */}
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="ios-headline">Upcoming Bills</span>
            <button onClick={() => navigateTo('bills')} className="text-primary ios-subhead">See all</button>
          </div>
          
          <div className="space-y-3">
            {upcomingBills.map((bill) => (
              <div key={bill.id} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-lg">
                  {bill.icon}
                </div>
                <div className="flex-1">
                  <p className="ios-subhead">{bill.name}</p>
                  <p className="ios-caption text-muted-foreground">Due {bill.dueDate}</p>
                </div>
                <p className="ios-subhead font-medium mono-numbers">{formatCurrency(bill.amount)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mini Charts */}
        <div className="grid grid-cols-2 gap-3">
          {/* Category Donut */}
          <div className="glass-card p-4">
            <p className="ios-caption text-muted-foreground mb-3">By Category</p>
            <div className="flex items-center justify-center">
              <svg className="w-20 h-20">
                {categoryBreakdown.slice(0, 5).map((cat, i, arr) => {
                  const total = arr.reduce((sum, c) => sum + c.value, 0);
                  const startAngle = arr.slice(0, i).reduce((sum, c) => sum + (c.value / total) * 360, 0);
                  const angle = (cat.value / total) * 360;
                  const x1 = 40 + 30 * Math.cos((startAngle - 90) * Math.PI / 180);
                  const y1 = 40 + 30 * Math.sin((startAngle - 90) * Math.PI / 180);
                  const x2 = 40 + 30 * Math.cos((startAngle + angle - 90) * Math.PI / 180);
                  const y2 = 40 + 30 * Math.sin((startAngle + angle - 90) * Math.PI / 180);
                  const largeArc = angle > 180 ? 1 : 0;
                  
                  return (
                    <path
                      key={cat.name}
                      d={`M 40 40 L ${x1} ${y1} A 30 30 0 ${largeArc} 1 ${x2} ${y2} Z`}
                      fill={cat.color}
                    />
                  );
                })}
                <circle cx="40" cy="40" r="15" fill="hsl(var(--background))" />
              </svg>
            </div>
          </div>

          {/* Weekly Trend */}
          <div className="glass-card p-4">
            <p className="ios-caption text-muted-foreground mb-3">This Week</p>
            <div className="flex items-end justify-between h-16">
              {weeklyTrend.map((day, i) => {
                const maxAmount = Math.max(...weeklyTrend.map(d => d.amount));
                const height = (day.amount / maxAmount) * 100;
                return (
                  <div key={day.day} className="flex flex-col items-center gap-1">
                    <div 
                      className="w-5 rounded-t bg-primary/80"
                      style={{ height: `${height}%` }}
                    />
                    <span className="ios-caption2 text-muted-foreground">{day.day[0]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Alert Cards */}
        {smartInsights.slice(0, 2).map((insight) => (
          <div 
            key={insight.id}
            className={`glass-card p-4 border-l-4 ${
              insight.type === 'warning' ? 'border-l-warning' : 
              insight.type === 'success' ? 'border-l-success' : 
              'border-l-primary'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <p className="ios-subhead font-medium mb-1">{insight.title}</p>
                <p className="ios-caption text-muted-foreground">{insight.message}</p>
              </div>
              <button 
                onClick={() => navigateTo(insight.actionScreen)}
                className="px-3 py-1.5 bg-primary/20 text-primary rounded-lg ios-caption font-medium"
              >
                {insight.action}
              </button>
            </div>
          </div>
        ))}

        {/* Bottom Padding */}
        <div className="h-4" />
      </div>
    </div>
  );
}
