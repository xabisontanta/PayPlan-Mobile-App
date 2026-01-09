import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

const icons = {
  success: CheckCircle,
  warning: AlertTriangle,
  error: XCircle,
  info: Info,
};

const colors = {
  success: 'bg-success/20 border-success/30 text-success',
  warning: 'bg-warning/20 border-warning/30 text-warning',
  error: 'bg-destructive/20 border-destructive/30 text-destructive',
  info: 'bg-primary/20 border-primary/30 text-primary',
};

export function ToastContainer() {
  const { toasts, removeToast } = useApp();

  return (
    <div className="absolute top-16 left-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => {
        const Icon = icons[toast.type];
        
        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl animate-slide-up pointer-events-auto ${colors[toast.type]}`}
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            <p className="ios-subhead flex-1">{toast.message}</p>
            <button 
              onClick={() => removeToast(toast.id)}
              className="p-1 -mr-1 opacity-60 hover:opacity-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
