import React, { ReactNode } from 'react';
import { X } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

interface BottomSheetProps {
  id: string;
  title?: string;
  children: ReactNode;
  height?: 'auto' | 'half' | 'full';
}

export function BottomSheet({ id, title, children, height = 'auto' }: BottomSheetProps) {
  const { showBottomSheet, setShowBottomSheet } = useApp();
  
  if (showBottomSheet !== id) return null;

  const heightClasses = {
    auto: 'max-h-[85%]',
    half: 'h-[50%]',
    full: 'h-[95%]',
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 z-40 animate-fade-in"
        onClick={() => setShowBottomSheet(null)}
      />
      
      {/* Sheet */}
      <div className={`absolute bottom-0 left-0 right-0 bg-background-elevated rounded-t-3xl z-50 animate-slide-up ${heightClasses[height]} overflow-hidden flex flex-col`}>
        {/* Grabber */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="sheet-grabber" />
        </div>
        
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between px-4 pb-3 border-b border-border">
            <h2 className="ios-headline">{title}</h2>
            <button 
              onClick={() => setShowBottomSheet(null)}
              className="p-2 -mr-2 text-muted-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        
        {/* Content */}
        <div className="flex-1 overflow-auto hide-scrollbar">
          {children}
        </div>
      </div>
    </>
  );
}
