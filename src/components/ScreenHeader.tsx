import React, { ReactNode } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

interface ScreenHeaderProps {
  title: string;
  showBack?: boolean;
  rightAction?: ReactNode;
  large?: boolean;
  transparent?: boolean;
}

export function ScreenHeader({ title, showBack = false, rightAction, large = false, transparent = false }: ScreenHeaderProps) {
  const { goBack } = useApp();

  return (
    <div className={`sticky top-0 z-30 safe-top ${transparent ? '' : 'bg-background/80 backdrop-blur-xl'}`}>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2 flex-1">
          {showBack && (
            <button 
              onClick={goBack}
              className="flex items-center text-primary -ml-2 p-2"
            >
              <ChevronLeft className="w-6 h-6" />
              <span className="ios-body">Back</span>
            </button>
          )}
          {!large && (
            <h1 className="ios-headline font-semibold truncate">{title}</h1>
          )}
        </div>
        {rightAction && (
          <div className="flex items-center gap-2">
            {rightAction}
          </div>
        )}
      </div>
      {large && (
        <div className="px-4 pb-2">
          <h1 className="ios-title-large">{title}</h1>
        </div>
      )}
    </div>
  );
}
