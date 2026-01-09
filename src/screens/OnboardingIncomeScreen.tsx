import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Plus, X, Check } from 'lucide-react';

const incomeTypes = [
  { id: 'salary', label: 'Salary/Wages', icon: '💼' },
  { id: 'freelance', label: 'Freelance', icon: '💻' },
  { id: 'business', label: 'Business Income', icon: '🏢' },
  { id: 'investments', label: 'Investments', icon: '📈' },
  { id: 'rental', label: 'Rental Income', icon: '🏠' },
  { id: 'other', label: 'Other', icon: '💰' },
];

export function OnboardingIncomeScreen() {
  const { navigateTo } = useApp();
  const [selectedSources, setSelectedSources] = useState<string[]>(['salary']);
  const [incomeAmounts, setIncomeAmounts] = useState<Record<string, string>>({ salary: '45000' });

  const toggleSource = (id: string) => {
    if (selectedSources.includes(id)) {
      setSelectedSources(selectedSources.filter(s => s !== id));
      const newAmounts = { ...incomeAmounts };
      delete newAmounts[id];
      setIncomeAmounts(newAmounts);
    } else {
      setSelectedSources([...selectedSources, id]);
      setIncomeAmounts({ ...incomeAmounts, [id]: '' });
    }
  };

  const handleContinue = () => {
    navigateTo('onboarding-expenses');
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Income Sources" showBack />
      
      <div className="flex-1 px-6 py-4 overflow-auto hide-scrollbar">
        {/* Progress */}
        <div className="flex gap-2 mb-6">
          {[1, 2, 3, 4].map((step) => (
            <div 
              key={step}
              className={`flex-1 h-1 rounded-full ${step === 1 ? 'bg-primary' : 'bg-muted'}`}
            />
          ))}
        </div>

        <h2 className="ios-title mb-2">What are your income sources?</h2>
        <p className="ios-subhead text-muted-foreground mb-6">
          Select all that apply. You can add amounts now or later.
        </p>

        <div className="space-y-3">
          {incomeTypes.map((type) => {
            const isSelected = selectedSources.includes(type.id);
            return (
              <div key={type.id}>
                <button
                  onClick={() => toggleSource(type.id)}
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
                        value={incomeAmounts[type.id] || ''}
                        onChange={(e) => setIncomeAmounts({ ...incomeAmounts, [type.id]: e.target.value })}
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
        <button 
          onClick={handleContinue}
          className="w-full mt-3 py-3 text-muted-foreground ios-subhead"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
