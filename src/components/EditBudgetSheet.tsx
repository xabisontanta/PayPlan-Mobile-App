import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Budget, formatCurrency } from '@/data/mockData';
import { useApp } from '@/contexts/AppContext';

interface EditBudgetSheetProps {
  budget: Budget | null;
  isOpen: boolean;
  onClose: () => void;
}

export function EditBudgetSheet({ budget, isOpen, onClose }: EditBudgetSheetProps) {
  const { updateBudget, showToast } = useApp();
  const [name, setName] = useState('');
  const [allocated, setAllocated] = useState('');

  useEffect(() => {
    if (budget) {
      setName(budget.name);
      setAllocated(budget.allocated.toString());
    }
  }, [budget]);

  const handleSave = () => {
    if (!budget) return;
    
    const allocatedNum = parseFloat(allocated);
    if (isNaN(allocatedNum) || allocatedNum <= 0) {
      showToast('error', 'Please enter a valid budget amount');
      return;
    }
    
    if (!name.trim()) {
      showToast('error', 'Please enter a budget name');
      return;
    }

    updateBudget(budget.id, { 
      name: name.trim(), 
      allocated: allocatedNum 
    });
    showToast('success', 'Budget updated successfully');
    onClose();
  };

  if (!isOpen || !budget) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      
      {/* Sheet */}
      <div className="absolute bottom-0 left-0 right-0 z-50 animate-slide-up">
        <div className="bg-card rounded-t-3xl px-6 pt-3 pb-8 safe-bottom">
          {/* Grabber */}
          <div className="w-10 h-1 bg-muted-foreground/30 rounded-full mx-auto mb-4" />
          
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="ios-headline">Edit Budget</h2>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {/* Budget Icon & Category */}
          <div className="flex items-center gap-3 mb-6 p-4 bg-muted/50 rounded-2xl">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
              style={{ backgroundColor: `${budget.color}20` }}
            >
              {budget.icon}
            </div>
            <div>
              <p className="ios-caption text-muted-foreground">Category</p>
              <p className="ios-body font-medium">{budget.category}</p>
            </div>
          </div>

          {/* Name Input */}
          <div className="mb-4">
            <label className="ios-caption text-muted-foreground mb-2 block">Budget Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-muted rounded-xl px-4 py-3 ios-body focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter budget name"
            />
          </div>

          {/* Amount Input */}
          <div className="mb-6">
            <label className="ios-caption text-muted-foreground mb-2 block">Budget Amount (ZAR)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 ios-body text-muted-foreground">R</span>
              <input
                type="number"
                value={allocated}
                onChange={(e) => setAllocated(e.target.value)}
                className="w-full bg-muted rounded-xl pl-8 pr-4 py-3 ios-body mono-numbers focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>
            <p className="ios-caption text-muted-foreground mt-2">
              Currently spent: {formatCurrency(budget.spent)}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 bg-muted rounded-xl ios-body font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl ios-body font-medium"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
