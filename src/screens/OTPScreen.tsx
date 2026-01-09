import React, { useState, useRef } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';

export function OTPScreen() {
  const { navigateTo } = useApp();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    navigateTo('kyc');
  };

  const handleResend = () => {
    // Mock resend
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Verify" showBack />
      
      <div className="flex-1 px-6 py-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">📱</span>
          </div>
          <h2 className="ios-title mb-2">Enter verification code</h2>
          <p className="ios-subhead text-muted-foreground">
            We sent a 6-digit code to your email/phone
          </p>
        </div>

        {/* OTP Inputs */}
        <div className="flex justify-center gap-3 mb-8">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 rounded-xl bg-secondary text-center text-2xl font-semibold border-2 border-transparent focus:border-primary focus:outline-none transition-colors"
            />
          ))}
        </div>

        <button
          onClick={handleResend}
          className="w-full text-center text-primary ios-subhead"
        >
          Didn't receive code? Resend
        </button>
      </div>

      <div className="px-6 pb-8 safe-bottom">
        <button onClick={handleVerify} className="w-full btn-primary-glow">
          Verify
        </button>
      </div>
    </div>
  );
}
