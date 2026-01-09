import React, { ReactNode } from 'react';

interface PhoneFrameProps {
  children: ReactNode;
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-900 p-4">
      {/* Phone Frame */}
      <div className="relative w-[390px] h-[844px] bg-background rounded-[50px] shadow-2xl overflow-hidden border-[12px] border-neutral-800">
        {/* Dynamic Island */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[126px] h-[37px] bg-black rounded-full z-50" />
        
        {/* Screen Content */}
        <div className="relative w-full h-full overflow-hidden">
          {children}
        </div>
        
        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-white/30 rounded-full z-50" />
      </div>
    </div>
  );
}
