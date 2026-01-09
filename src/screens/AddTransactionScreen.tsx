import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { categories } from '@/data/mockData';

export function AddTransactionScreen() {
  const { goBack, showToast } = useApp();
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [amount, setAmount] = useState('');
  const [merchant, setMerchant] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    showToast('success', 'Transaction added successfully');
    goBack();
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader 
        title="Add Transaction" 
        showBack
        rightAction={
          <button onClick={handleSave} className="text-primary ios-body font-semibold">
            Save
          </button>
        }
      />

      <div className="flex-1 overflow-auto hide-scrollbar px-4 py-4 space-y-6">
        {/* Type Toggle */}
        <div className="flex bg-secondary rounded-xl p-1">
          <button
            onClick={() => setType('expense')}
            className={`flex-1 py-2.5 rounded-lg ios-subhead font-medium transition-colors ${
              type === 'expense' ? 'bg-background shadow' : 'text-muted-foreground'
            }`}
          >
            Expense
          </button>
          <button
            onClick={() => setType('income')}
            className={`flex-1 py-2.5 rounded-lg ios-subhead font-medium transition-colors ${
              type === 'income' ? 'bg-background shadow' : 'text-muted-foreground'
            }`}
          >
            Income
          </button>
        </div>

        {/* Amount */}
        <div className="text-center py-4">
          <p className="ios-caption text-muted-foreground mb-2">Amount</p>
          <div className="flex items-center justify-center">
            <span className="text-4xl text-muted-foreground mr-2">R</span>
            <input
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="text-5xl font-bold bg-transparent outline-none text-center w-48 mono-numbers"
            />
          </div>
        </div>

        {/* Merchant */}
        <div>
          <label className="ios-caption text-muted-foreground mb-2 block">Merchant/Description</label>
          <input
            type="text"
            value={merchant}
            onChange={(e) => setMerchant(e.target.value)}
            placeholder="e.g., Woolworths, Uber"
            className="input-ios"
          />
        </div>

        {/* Category */}
        <div>
          <label className="ios-caption text-muted-foreground mb-2 block">Category</label>
          <div className="grid grid-cols-4 gap-2">
            {categories.filter(c => type === 'income' ? c.name === 'Income' : c.name !== 'Income').slice(0, 8).map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-colors ${
                  selectedCategory === cat.id 
                    ? 'bg-primary/20 border border-primary' 
                    : 'bg-secondary'
                }`}
              >
                <span className="text-xl">{cat.icon}</span>
                <span className="ios-caption2 truncate w-full text-center">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="ios-caption text-muted-foreground mb-2 block">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="input-ios"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="ios-caption text-muted-foreground mb-2 block">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add any additional details..."
            rows={3}
            className="input-ios resize-none"
          />
        </div>
      </div>

      <div className="px-4 pb-8 pt-4 safe-bottom">
        <button onClick={handleSave} className="w-full btn-primary-glow">
          Add Transaction
        </button>
      </div>
    </div>
  );
}
