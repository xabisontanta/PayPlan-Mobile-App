import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Check } from 'lucide-react';

const methods = [
  {
    id: 'zero-based',
    name: 'Zero-Based',
    description: 'Every rand has a job. Allocate all income to categories until you hit zero.',
    icon: '🎯',
    popular: true,
  },
  {
    id: '50-30-20',
    name: '50/30/20 Rule',
    description: '50% needs, 30% wants, 20% savings. Simple and effective.',
    icon: '📊',
    popular: false,
  },
  {
    id: 'envelope',
    name: 'Envelope System',
    description: 'Set spending limits per category. When it\'s gone, it\'s gone.',
    icon: '✉️',
    popular: false,
  },
  {
    id: 'pay-yourself',
    name: 'Pay Yourself First',
    description: 'Save first, then spend what\'s left. Great for building wealth.',
    icon: '💰',
    popular: false,
  },
];

export function OnboardingMethodScreen() {
  const { navigateTo } = useApp();
  const [selectedMethod, setSelectedMethod] = useState('zero-based');

  const handleContinue = () => {
    navigateTo('onboarding-bank');
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Budgeting Method" showBack />
      
      <div className="flex-1 px-6 py-4 overflow-auto hide-scrollbar">
        {/* Progress */}
        <div className="flex gap-2 mb-6">
          {[1, 2, 3, 4].map((step) => (
            <div 
              key={step}
              className={`flex-1 h-1 rounded-full ${step <= 3 ? 'bg-primary' : 'bg-muted'}`}
            />
          ))}
        </div>

        <h2 className="ios-title mb-2">Choose your style</h2>
        <p className="ios-subhead text-muted-foreground mb-6">
          Pick a budgeting method. You can always change it later.
        </p>

        <div className="space-y-3">
          {methods.map((method) => {
            const isSelected = selectedMethod === method.id;
            return (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full text-left p-4 rounded-xl transition-colors relative ${
                  isSelected ? 'bg-primary/20 border border-primary' : 'bg-secondary'
                }`}
              >
                {method.popular && (
                  <span className="absolute top-2 right-2 px-2 py-0.5 bg-primary/30 rounded-full ios-caption2 text-primary font-medium">
                    Popular
                  </span>
                )}
                <div className="flex items-start gap-4">
                  <span className="text-2xl mt-1">{method.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="ios-headline">{method.name}</span>
                      {isSelected && <Check className="w-4 h-4 text-primary" />}
                    </div>
                    <p className="ios-subhead text-muted-foreground mt-1">
                      {method.description}
                    </p>
                  </div>
                </div>
              </button>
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
