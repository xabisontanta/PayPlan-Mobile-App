import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

interface AddBudgetSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const ICONS = ['🛒', '🚗', '🍽️', '🎬', '🛍️', '📱', '💪', '🏠', '✈️', '🎮', '📚', '💊', '🐕', '🎁', '💇', '🔧'];
const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#ef4444', '#14b8a6', '#6366f1', '#22c55e'];

export function AddBudgetSheet({ isOpen, onClose }: AddBudgetSheetProps) {
  const { addBudget, showToast } = useApp();
  const [name, setName] = useState('');
  const [allocated, setAllocated] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('🛒');
  const [selectedColor, setSelectedColor] = useState('#10b981');

  const handleSave = () => {
    const allocatedNum = parseFloat(allocated);
    if (isNaN(allocatedNum) || allocatedNum <= 0) {
      showToast('error', 'Please enter a valid budget amount');
      return;
    }
    
    if (!name.trim()) {
      showToast('error', 'Please enter a budget name');
      return;
    }

    addBudget({
      name: name.trim(),
      category: name.trim().toLowerCase(),
      icon: selectedIcon,
      allocated: allocatedNum,
      color: selectedColor,
    });
    
    showToast('success', 'Budget created successfully');
    
    // Reset form
    setName('');
    setAllocated('');
    setSelectedIcon('🛒');
    setSelectedColor('#10b981');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      
      {/* Sheet */}
      <div className="absolute bottom-0 left-0 right-0 z-50 animate-slide-up max-h-[85%] overflow-auto">
        <div className="bg-card rounded-t-3xl px-6 pt-3 pb-8 safe-bottom">
          {/* Grabber */}
          <div className="w-10 h-1 bg-muted-foreground/30 rounded-full mx-auto mb-4" />
          
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="ios-headline">Add New Budget</h2>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {/* Name Input */}
          <div className="mb-4">
            <label className="ios-caption text-muted-foreground mb-2 block">Budget Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-muted rounded-xl px-4 py-3 ios-body focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g. Groceries, Entertainment"
            />
          </div>

          {/* Amount Input */}
          <div className="mb-5">
            <label className="ios-caption text-muted-foreground mb-2 block">Monthly Budget (ZAR)</label>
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
          </div>

          {/* Icon Picker */}
          <div className="mb-5">
            <label className="ios-caption text-muted-foreground mb-2 block">Choose Icon</label>
            <div className="grid grid-cols-8 gap-2">
              {ICONS.map((icon) => (
                <button
                  key={icon}
                  onClick={() => setSelectedIcon(icon)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${
                    selectedIcon === icon 
                      ? 'bg-primary/20 ring-2 ring-primary scale-110' 
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Color Picker */}
          <div className="mb-6">
            <label className="ios-caption text-muted-foreground mb-2 block">Choose Color</label>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    selectedColor === color ? 'ring-2 ring-offset-2 ring-offset-card ring-primary scale-110' : ''
                  }`}
                  style={{ backgroundColor: color }}
                >
                  {selectedColor === color && <Check className="w-4 h-4 text-white" />}
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="mb-6 p-4 bg-muted/50 rounded-2xl">
            <p className="ios-caption text-muted-foreground mb-2">Preview</p>
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                style={{ backgroundColor: `${selectedColor}20` }}
              >
                {selectedIcon}
              </div>
              <div className="flex-1">
                <p className="ios-body">{name || 'Budget Name'}</p>
                <p className="ios-caption text-muted-foreground">
                  R 0.00 / {allocated ? `R ${parseFloat(allocated).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}` : 'R 0.00'}
                </p>
              </div>
              <div 
                className="w-2 h-8 rounded-full"
                style={{ backgroundColor: selectedColor }}
              />
            </div>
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
              Create Budget
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
