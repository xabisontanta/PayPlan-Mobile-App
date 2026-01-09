import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Search, Filter, Plus, ChevronRight } from 'lucide-react';
import { transactions, formatCurrency, Transaction } from '@/data/mockData';

export function TransactionsScreen() {
  const { navigateTo } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'income' | 'expense'>('all');

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'income' && t.isIncome) ||
                         (selectedFilter === 'expense' && !t.isIncome);
    return matchesSearch && matchesFilter;
  });

  // Group by date
  const groupedTransactions = filteredTransactions.reduce((groups, t) => {
    const date = t.date;
    if (!groups[date]) groups[date] = [];
    groups[date].push(t);
    return groups;
  }, {} as Record<string, Transaction[]>);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (dateStr === today.toISOString().split('T')[0]) return 'Today';
    if (dateStr === yesterday.toISOString().split('T')[0]) return 'Yesterday';
    return date.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'short' });
  };

  return (
    <div className="flex flex-col h-full bg-background pb-[84px]">
      <ScreenHeader 
        title="Transactions" 
        large
        rightAction={
          <button 
            onClick={() => navigateTo('add-transaction')}
            className="p-2 bg-primary rounded-full"
          >
            <Plus className="w-5 h-5 text-primary-foreground" />
          </button>
        }
      />

      {/* Search & Filters */}
      <div className="px-4 pb-3 space-y-3">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search transactions"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-ios pl-12 pr-12"
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2">
            <Filter className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="flex gap-2">
          {(['all', 'income', 'expense'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-full ios-subhead capitalize transition-colors ${
                selectedFilter === filter 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-secondary text-muted-foreground'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction List */}
      <div className="flex-1 overflow-auto hide-scrollbar">
        {Object.entries(groupedTransactions).map(([date, txns]) => (
          <div key={date}>
            {/* Sticky Date Header */}
            <div className="sticky top-0 bg-background/90 backdrop-blur-sm px-4 py-2 z-10">
              <span className="ios-footnote text-muted-foreground font-medium">{formatDate(date)}</span>
            </div>

            {/* Transactions */}
            {txns.map((t) => (
              <button
                key={t.id}
                onClick={() => navigateTo('transaction-detail')}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-xl">
                  {t.categoryIcon}
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <p className="ios-body">{t.merchant}</p>
                    {t.isRecurring && (
                      <span className="px-1.5 py-0.5 bg-primary/20 text-primary rounded ios-caption2">Recurring</span>
                    )}
                  </div>
                  <p className="ios-caption text-muted-foreground">{t.category} • {t.time}</p>
                </div>
                <div className="text-right">
                  <p className={`ios-body font-medium mono-numbers ${t.isIncome ? 'text-success' : ''}`}>
                    {t.isIncome ? '+' : '-'}{formatCurrency(t.amount)}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
