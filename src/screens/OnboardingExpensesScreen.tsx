import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Plus, Check } from 'lucide-react';

const expenseTypes = [
  { id: 'housing', label: 'Housing/Rent', icon: '🏠', default: '12500' },
  { id: 'utilities', label: 'Utilities', icon: '⚡', default: '2500' },
  { id: 'groceries', label: 'Groceries', icon: '🛒', default: '6000' },
  { id: 'transport', label: 'Transport/Fuel', icon: '🚗', default: '3000' },
  { id: 'insurance', label: 'Insurance', icon: '🛡️', default: '2000' },
  { id: 'medical', label: 'Medical Aid', icon: '🏥', default: '3200' },
  { id: 'debt', label: 'Debt Payments', icon: '💳', default: '' },
  { id: 'childcare', label: 'Childcare/School', icon: '👶', default: '' },
];

export function OnboardingExpensesScreen() {
  const { navigateTo } = useApp();
  const [selectedExpenses, setSelectedExpenses] = useState<string[]>(['housing', 'utilities', 'groceries', 'transport']);
  const [expenseAmounts, setExpenseAmounts] = useState<Record<string, string>>({
    housing: '12500',
    utilities: '2500',
    groceries: '6000',
    transport: '3000',
  });

  const toggleExpense = (id: string) => {
    const type = expenseTypes.find(t => t.id === id);
    if (selectedExpenses.includes(id)) {
      setSelectedExpenses(selectedExpenses.filter(s => s !== id));
      const newAmounts = { ...expenseAmounts };
      delete newAmounts[id];
      setExpenseAmounts(newAmounts);
    } else {
      setSelectedExpenses([...selectedExpenses, id]);
      setExpenseAmounts({ ...expenseAmounts, [id]: type?.default || '' });
    }
  };

  const handleContinue = () => {
    navigateTo('onboarding-method');
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Essential Expenses" showBack />
      
      <div className="flex-1 px-6 py-4 overflow-auto hide-scrollbar">
        {/* Progress */}
        <div className="flex gap-2 mb-6">
          {[1, 2, 3, 4].map((step) => (
            <div 
              key={step}
              className={`flex-1 h-1 rounded-full ${step <= 2 ? 'bg-primary' : 'bg-muted'}`}
            />
          ))}
        </div>

        <h2 className="ios-title mb-2">Your essential expenses</h2>
        <p className="ios-subhead text-muted-foreground mb-6">
          These are fixed costs you need to cover each month.
        </p>

        <div className="space-y-3">
          {expenseTypes.map((type) => {
            const isSelected = selectedExpenses.includes(type.id);
            return (
              <div key={type.id}>
                <button
                  onClick={() => toggleExpense(type.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl transition-colors ${
                    isSelected ? 'bg-primary/20 border border-primary' : 'bg-secondary'
                  }`}
                >
                  <span className="text-2xl">{type.icon}</span>
                  <span className="ios-body flex-1 text-left">{type.label}</span>
                  {isSelected ? (
                    <Check className="w-5 h-5 text-primary" />
                  ) : (
                    <Plus className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>
                
                {isSelected && (
                  <div className="mt-2 ml-14">
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">R</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="Monthly amount"
                        value={expenseAmounts[type.id] || ''}
                        onChange={(e) => setExpenseAmounts({ ...expenseAmounts, [type.id]: e.target.value })}
                        className="input-ios pl-8"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-6 pb-8 pt-4 safe-bottom">
        <button onClick={handleContinue} className="w-full btn-primary-glow">
          Continue
        </button>
      </div>
    </div>
  );
}
