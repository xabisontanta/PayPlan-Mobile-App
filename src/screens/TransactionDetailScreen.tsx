import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { ChevronLeft, Split, RefreshCw, Tag, StickyNote, Receipt, Trash2 } from 'lucide-react';
import { formatCurrency, transactions } from '@/data/mockData';

export function TransactionDetailScreen() {
  const { goBack, showToast } = useApp();
  const transaction = transactions[0]; // Mock - would get from route params

  const handleSplit = () => showToast('info', 'Split transaction feature coming soon');
  const handleRecurring = () => showToast('success', 'Marked as recurring');
  const handleAddTag = () => showToast('info', 'Tag added');
  const handleAddNote = () => showToast('info', 'Note added');
  const handleAddReceipt = () => showToast('info', 'Receipt scanner opened');
  const handleDelete = () => showToast('warning', 'Transaction deleted');

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Transaction" showBack />

      <div className="flex-1 overflow-auto hide-scrollbar px-4 py-4 space-y-6">
        {/* Main Info */}
        <div className="text-center py-6">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center text-4xl mx-auto mb-4">
            {transaction.categoryIcon}
          </div>
          <h2 className="ios-title mb-1">{transaction.merchant}</h2>
          <p className="ios-subhead text-muted-foreground">{transaction.category}</p>
          <p className={`text-4xl font-bold mono-numbers mt-4 ${transaction.isIncome ? 'text-success' : ''}`}>
            {transaction.isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
          </p>
        </div>

        {/* Details */}
        <div className="glass-card divide-y divide-border">
          <div className="list-item-ios">
            <span className="text-muted-foreground">Date</span>
            <span>{new Date(transaction.date).toLocaleDateString('en-ZA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="list-item-ios">
            <span className="text-muted-foreground">Time</span>
            <span>{transaction.time}</span>
          </div>
          <div className="list-item-ios">
            <span className="text-muted-foreground">Account</span>
            <span>{transaction.account}</span>
          </div>
          <div className="list-item-ios">
            <span className="text-muted-foreground">Status</span>
            <span className="text-success">Completed</span>
          </div>
        </div>

        {/* Actions */}
        <div className="glass-card divide-y divide-border">
          <button onClick={handleSplit} className="list-item-ios w-full">
            <div className="flex items-center gap-3">
              <Split className="w-5 h-5 text-primary" />
              <span>Split Transaction</span>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground rotate-180" />
          </button>
          <button onClick={handleRecurring} className="list-item-ios w-full">
            <div className="flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-primary" />
              <span>Mark as Recurring</span>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground rotate-180" />
          </button>
          <button onClick={handleAddTag} className="list-item-ios w-full">
            <div className="flex items-center gap-3">
              <Tag className="w-5 h-5 text-primary" />
              <span>Add Tags</span>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground rotate-180" />
          </button>
          <button onClick={handleAddNote} className="list-item-ios w-full">
            <div className="flex items-center gap-3">
              <StickyNote className="w-5 h-5 text-primary" />
              <span>Add Note</span>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground rotate-180" />
          </button>
          <button onClick={handleAddReceipt} className="list-item-ios w-full">
            <div className="flex items-center gap-3">
              <Receipt className="w-5 h-5 text-primary" />
              <span>Add Receipt</span>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground rotate-180" />
          </button>
        </div>

        {/* Delete */}
        <button 
          onClick={handleDelete}
          className="w-full flex items-center justify-center gap-2 py-3 text-destructive"
        >
          <Trash2 className="w-5 h-5" />
          <span className="ios-body">Delete Transaction</span>
        </button>
      </div>
    </div>
  );
}
