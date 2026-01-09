import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { TrendingUp, TrendingDown, Download, ChevronRight, Target, Lightbulb, BarChart3 } from 'lucide-react';
import { formatCurrency, monthlyStats, categoryBreakdown, smartInsights, goals, weeklyTrend } from '@/data/mockData';

export function InsightsScreen() {
  const { navigateTo, demoSettings } = useApp();

  const incomeVsExpense = {
    income: monthlyStats.totalIncome,
    expense: monthlyStats.totalExpenses,
    difference: monthlyStats.totalIncome - monthlyStats.totalExpenses,
  };

  return (
    <div className="flex flex-col h-full bg-background pb-[84px]">
      <div className="safe-top bg-background">
        <div className="px-4 py-3">
          <h1 className="ios-title-large">Insights</h1>
        </div>
      </div>

      <div className="flex-1 overflow-auto hide-scrollbar px-4 space-y-4 py-2">
        {/* Monthly Report */}
        <button 
          onClick={() => navigateTo('monthly-report')}
          className="w-full glass-card-glow p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              <span className="ios-headline">Monthly Report</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
          <p className="ios-subhead text-muted-foreground">
            January 2024 • View your complete financial summary
          </p>
        </button>

        {/* Income vs Expense */}
        <div className="glass-card p-4">
          <p className="ios-headline mb-4">Income vs Expenses</p>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="ios-caption text-muted-foreground">Income</span>
              </div>
              <p className="text-xl font-bold text-success mono-numbers">{formatCurrency(incomeVsExpense.income)}</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingDown className="w-4 h-4 text-destructive" />
                <span className="ios-caption text-muted-foreground">Expenses</span>
              </div>
              <p className="text-xl font-bold mono-numbers">{formatCurrency(incomeVsExpense.expense)}</p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-success/10 border border-success/20">
            <p className="ios-subhead text-center">
              <span className="text-success font-medium">+{formatCurrency(incomeVsExpense.difference)}</span>
              <span className="text-muted-foreground"> net savings this month</span>
            </p>
          </div>
        </div>

        {/* Spending Breakdown */}
        <div className="glass-card p-4">
          <p className="ios-headline mb-4">Spending Breakdown</p>
          
          <div className="space-y-3">
            {categoryBreakdown.slice(0, 5).map((cat) => {
              const total = categoryBreakdown.reduce((sum, c) => sum + c.value, 0);
              const percentage = (cat.value / total) * 100;
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="ios-subhead">{cat.name}</span>
                    <span className="ios-caption text-muted-foreground">{formatCurrency(cat.value)}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full"
                      style={{ width: `${percentage}%`, backgroundColor: cat.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* vs Last Month */}
        <div className="glass-card p-4">
          <p className="ios-headline mb-3">vs Last Month</p>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 rounded-xl bg-secondary">
              <p className="text-lg font-bold text-success">-12%</p>
              <p className="ios-caption text-muted-foreground">Spending</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-secondary">
              <p className="text-lg font-bold text-success">+5%</p>
              <p className="ios-caption text-muted-foreground">Savings</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-secondary">
              <p className="text-lg font-bold text-primary">+12</p>
              <p className="ios-caption text-muted-foreground">Score</p>
            </div>
          </div>
        </div>

        {/* Forecast */}
        <button 
          onClick={() => demoSettings.premium ? navigateTo('forecast') : navigateTo('premium-upsell')}
          className="w-full glass-card p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="ios-headline mb-1">Forecast</p>
              <p className="ios-subhead text-muted-foreground">
                See where you'll be in 3, 6, 12 months
              </p>
            </div>
            {demoSettings.premium ? (
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            ) : (
              <span className="px-2 py-1 bg-primary/20 text-primary rounded-lg ios-caption2">Premium</span>
            )}
          </div>
        </button>

        {/* Smart Insights */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              <span className="ios-headline">Smart Insights</span>
            </div>
          </div>
          
          <div className="space-y-3">
            {smartInsights.map((insight) => (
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
                    className="px-3 py-1.5 bg-primary/20 text-primary rounded-lg ios-caption font-medium shrink-0"
                  >
                    {insight.action}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Goals */}
        <button 
          onClick={() => navigateTo('goals')}
          className="w-full glass-card p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              <span className="ios-headline">Goals</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
          
          <div className="space-y-2">
            {goals.slice(0, 2).map((goal) => {
              const progress = (goal.currentAmount / goal.targetAmount) * 100;
              return (
                <div key={goal.id} className="flex items-center gap-3">
                  <span className="text-xl">{goal.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="ios-subhead">{goal.name}</span>
                      <span className="ios-caption text-primary">{Math.round(progress)}%</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </button>

        {/* Export */}
        <button 
          onClick={() => navigateTo('export')}
          className="w-full glass-card p-4"
        >
          <div className="flex items-center gap-3">
            <Download className="w-5 h-5 text-primary" />
            <div className="flex-1 text-left">
              <p className="ios-body">Export Data</p>
              <p className="ios-caption text-muted-foreground">PDF or CSV reports</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </button>

        <div className="h-4" />
      </div>
    </div>
  );
}
