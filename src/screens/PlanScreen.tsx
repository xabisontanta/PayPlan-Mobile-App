import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Budget, bills, subscriptions, sinkingFunds, debts, formatCurrency } from '@/data/mockData';
import { ChevronRight, Calendar, CreditCard, PiggyBank, Landmark, Check, Clock, AlertCircle, Lock, Plus } from 'lucide-react';
import { EditBudgetSheet } from '@/components/EditBudgetSheet';
import { AddBudgetSheet } from '@/components/AddBudgetSheet';

type PlanTab = 'overview' | 'budgets' | 'bills' | 'subscriptions' | 'sinking' | 'debt';

export function PlanScreen() {
  const { navigateTo, demoSettings, budgetList } = useApp();
  const [activeTab, setActiveTab] = useState<PlanTab>('overview');
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);
  const [showAddBudget, setShowAddBudget] = useState(false);

  const tabs: { id: PlanTab; label: string; icon: any }[] = [
    { id: 'overview', label: 'Overview', icon: null },
    { id: 'budgets', label: 'Budgets', icon: null },
    { id: 'bills', label: 'Bills', icon: null },
    { id: 'subscriptions', label: 'Subs', icon: null },
    { id: 'sinking', label: 'Funds', icon: null },
    { id: 'debt', label: 'Debt', icon: null },
  ];

  const totalBudget = budgetList.reduce((sum, b) => sum + b.allocated, 0);
  const totalSpent = budgetList.reduce((sum, b) => sum + b.spent, 0);
  const unpaidBills = bills.filter(b => !b.isPaid);
  const monthlySubscriptions = subscriptions.filter(s => s.isActive && s.frequency === 'monthly').reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="flex flex-col h-full bg-background pb-[84px]">
      <div className="safe-top bg-background">
        <div className="px-4 py-3">
          <h1 className="ios-title-large">Plan</h1>
        </div>
        
        {/* Sub-tabs */}
        <div className="flex overflow-x-auto hide-scrollbar px-4 pb-3 gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full ios-subhead whitespace-nowrap transition-colors ${
                activeTab === tab.id 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-secondary text-muted-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-auto hide-scrollbar px-4">
        {activeTab === 'overview' && (
          <div className="space-y-4 py-4">
            {/* Budget Overview */}
            <button 
              onClick={() => setActiveTab('budgets')}
              className="w-full glass-card-premium p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="ios-headline">Budgets</span>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="ios-subhead text-muted-foreground">
                  {formatCurrency(totalSpent)} / {formatCurrency(totalBudget)}
                </span>
                <span className="ios-caption text-primary">{Math.round((totalSpent / totalBudget) * 100)}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${(totalSpent / totalBudget) * 100}%` }}
                />
              </div>
            </button>

            {/* Bills Overview */}
            <button 
              onClick={() => setActiveTab('bills')}
              className="w-full glass-card-premium p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="ios-headline">Bills</span>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-success" />
                  <span className="ios-subhead">{bills.filter(b => b.isPaid).length} Paid</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-warning" />
                  <span className="ios-subhead">{unpaidBills.length} Upcoming</span>
                </div>
              </div>
              <p className="ios-caption text-muted-foreground mt-2">
                {formatCurrency(unpaidBills.reduce((sum, b) => sum + b.amount, 0))} remaining this month
              </p>
            </button>

            {/* Subscriptions */}
            <button 
              onClick={() => demoSettings.bankConnected ? setActiveTab('subscriptions') : navigateTo('premium-upsell')}
              className="w-full glass-card-premium p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="ios-headline">Subscriptions</span>
                  {!demoSettings.bankConnected && <Lock className="w-4 h-4 text-muted-foreground" />}
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="ios-subhead text-muted-foreground">
                {subscriptions.filter(s => s.isActive).length} active • {formatCurrency(monthlySubscriptions)}/mo
              </p>
            </button>

            {/* Sinking Funds */}
            <button 
              onClick={() => setActiveTab('sinking')}
              className="w-full glass-card-premium p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="ios-headline">Sinking Funds</span>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex gap-2 overflow-x-auto hide-scrollbar">
                {sinkingFunds.slice(0, 3).map((fund) => (
                  <div 
                    key={fund.id}
                    className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-full"
                  >
                    <span>{fund.icon}</span>
                    <span className="ios-caption">{fund.name}</span>
                  </div>
                ))}
              </div>
            </button>

            {/* Debt */}
            <button 
              onClick={() => setActiveTab('debt')}
              className="w-full glass-card-premium p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="ios-headline">Debt Payoff</span>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="ios-subhead text-muted-foreground">
                {debts.length} accounts • {formatCurrency(debts.reduce((sum, d) => sum + d.remainingAmount, 0))} total
              </p>
            </button>
          </div>
        )}

        {activeTab === 'budgets' && (
          <div className="space-y-3 py-4">
            {/* Add Budget Button */}
            <button
              onClick={() => setShowAddBudget(true)}
              className="w-full glass-card p-4 border-2 border-dashed border-primary/30 hover:border-primary/50 transition-colors flex items-center justify-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Plus className="w-5 h-5 text-primary" />
              </div>
              <span className="ios-body text-primary font-medium">Add New Budget</span>
            </button>

            {budgetList.map((budget) => {
              const percentage = (budget.spent / budget.allocated) * 100;
              const isOverBudget = percentage > 100;
              
              return (
                <button 
                  key={budget.id}
                  onClick={() => setEditingBudget(budget)}
                  className="w-full glass-card p-4 active:scale-[0.98] transition-transform"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                      style={{ backgroundColor: `${budget.color}20` }}
                    >
                      {budget.icon}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="ios-body">{budget.name}</p>
                      <p className="ios-caption text-muted-foreground">
                        {formatCurrency(budget.spent)} / {formatCurrency(budget.allocated)}
                      </p>
                    </div>
                    <span className={`ios-subhead font-medium ${isOverBudget ? 'text-destructive' : 'text-primary'}`}>
                      {Math.round(percentage)}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${isOverBudget ? 'bg-destructive' : 'bg-primary'}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {activeTab === 'bills' && (
          <div className="space-y-4 py-4">
            {/* Calendar Preview */}
            <div className="glass-card p-4">
              <p className="ios-caption text-muted-foreground mb-3">January 2024</p>
              <div className="grid grid-cols-7 gap-1 text-center">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d) => (
                  <span key={d} className="ios-caption2 text-muted-foreground py-1">{d}</span>
                ))}
                {Array.from({ length: 31 }, (_, i) => {
                  const hasBill = bills.some(b => parseInt(b.dueDate.split('-')[2]) === i + 1);
                  return (
                    <div 
                      key={i}
                      className={`aspect-square flex items-center justify-center rounded-full ios-caption ${
                        hasBill ? 'bg-primary/20 text-primary font-medium' : ''
                      }`}
                    >
                      {i + 1}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bills List */}
            {bills.map((bill) => (
              <button 
                key={bill.id}
                onClick={() => navigateTo('bill-detail')}
                className="w-full glass-card p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-xl">
                    {bill.icon}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="ios-body">{bill.name}</p>
                    <p className="ios-caption text-muted-foreground">Due {bill.dueDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="ios-body font-medium mono-numbers">{formatCurrency(bill.amount)}</p>
                    {bill.isPaid ? (
                      <span className="ios-caption text-success">Paid</span>
                    ) : (
                      <span className="ios-caption text-warning">Pending</span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'subscriptions' && (
          <div className="space-y-3 py-4">
            {!demoSettings.bankConnected ? (
              <div className="text-center py-8">
                <Lock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="ios-headline mb-2">Connect your bank</p>
                <p className="ios-subhead text-muted-foreground mb-4">
                  Link a bank account to auto-detect subscriptions
                </p>
                <button 
                  onClick={() => navigateTo('accounts')}
                  className="btn-primary-glow"
                >
                  Connect Bank
                </button>
              </div>
            ) : (
              subscriptions.map((sub) => (
                <div key={sub.id} className="glass-card p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-2xl">
                      {sub.icon}
                    </div>
                    <div className="flex-1">
                      <p className="ios-body">{sub.name}</p>
                      <p className="ios-caption text-muted-foreground">
                        Next: {sub.billingDate} • {sub.frequency}
                      </p>
                    </div>
                    <p className="ios-body font-medium mono-numbers">{formatCurrency(sub.amount)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'sinking' && (
          <div className="space-y-3 py-4">
            {sinkingFunds.map((fund) => {
              const progress = (fund.currentAmount / fund.targetAmount) * 100;
              return (
                <div key={fund.id} className="glass-card p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                      style={{ backgroundColor: `${fund.color}20` }}
                    >
                      {fund.icon}
                    </div>
                    <div className="flex-1">
                      <p className="ios-body">{fund.name}</p>
                      <p className="ios-caption text-muted-foreground">Target: {fund.targetDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="ios-subhead text-muted-foreground">
                      {formatCurrency(fund.currentAmount)} / {formatCurrency(fund.targetAmount)}
                    </span>
                    <span className="ios-caption text-primary">{Math.round(progress)}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full"
                      style={{ width: `${progress}%`, backgroundColor: fund.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'debt' && (
          <div className="space-y-4 py-4">
            {/* Strategy Selector */}
            <div className="glass-card p-4">
              <p className="ios-caption text-muted-foreground mb-2">Payoff Strategy</p>
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg ios-subhead">
                  Avalanche
                </button>
                <button className="flex-1 py-2 bg-secondary rounded-lg ios-subhead text-muted-foreground">
                  Snowball
                </button>
              </div>
              <p className="ios-caption text-muted-foreground mt-2">
                Pay off highest interest first to save the most money
              </p>
            </div>

            {/* Debts */}
            {debts.map((debt) => {
              const progress = ((debt.totalAmount - debt.remainingAmount) / debt.totalAmount) * 100;
              return (
                <div key={debt.id} className="glass-card p-4">
                  <div className="flex items-center justify-between mb-3">
                    <p className="ios-body">{debt.name}</p>
                    <span className="ios-caption text-warning">{debt.interestRate}% APR</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="ios-subhead text-muted-foreground">
                      {formatCurrency(debt.remainingAmount)} remaining
                    </span>
                    <span className="ios-caption text-primary">{Math.round(progress)}% paid</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="ios-caption text-muted-foreground mt-2">
                    Min payment: {formatCurrency(debt.minimumPayment)}/mo • Due: {debt.dueDate}
                  </p>
                </div>
              );
            })}

            {/* Timeline */}
            <div className="glass-card p-4">
              <p className="ios-headline mb-3">Payoff Timeline</p>
              <p className="ios-subhead text-muted-foreground">
                At current rate, you'll be debt-free by <span className="text-primary font-medium">March 2028</span>
              </p>
              <button className="w-full mt-3 py-2 bg-primary/20 text-primary rounded-lg ios-subhead">
                See detailed plan
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Budget Sheet */}
      <EditBudgetSheet 
        budget={editingBudget}
        isOpen={editingBudget !== null}
        onClose={() => setEditingBudget(null)}
      />

      {/* Add Budget Sheet */}
      <AddBudgetSheet 
        isOpen={showAddBudget}
        onClose={() => setShowAddBudget(false)}
      />
    </div>
  );
}
