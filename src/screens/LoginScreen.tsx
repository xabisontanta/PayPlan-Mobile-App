import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Phone } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';

export function LoginScreen() {
  const { navigateTo } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    navigateTo('home', true);
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="Log In" showBack />
      
      <div className="flex-1 px-6 py-4 overflow-auto hide-scrollbar">
        {/* Toggle */}
        <div className="flex bg-secondary rounded-xl p-1 mb-6">
          <button
            onClick={() => setLoginMethod('email')}
            className={`flex-1 py-2.5 rounded-lg ios-subhead font-medium transition-colors ${
              loginMethod === 'email' ? 'bg-background shadow' : 'text-muted-foreground'
            }`}
          >
            Email
          </button>
          <button
            onClick={() => setLoginMethod('phone')}
            className={`flex-1 py-2.5 rounded-lg ios-subhead font-medium transition-colors ${
              loginMethod === 'phone' ? 'bg-background shadow' : 'text-muted-foreground'
            }`}
          >
            Phone
          </button>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {loginMethod === 'email' ? (
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-ios pl-12"
              />
            </div>
          ) : (
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="tel"
                placeholder="+27 Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input-ios pl-12"
              />
            </div>
          )}

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-ios pl-12 pr-12"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-muted-foreground" />
              ) : (
                <Eye className="w-5 h-5 text-muted-foreground" />
              )}
            </button>
          </div>

          <button className="w-full text-right text-primary ios-subhead">
            Forgot password?
          </button>
        </div>

        {/* SSO */}
        <div className="mt-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-border" />
            <span className="ios-caption text-muted-foreground">or continue with</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={() => navigateTo('sso')}
              className="flex-1 py-3 rounded-xl bg-secondary flex items-center justify-center gap-2"
            >
              <span className="text-xl">🍎</span>
              <span className="ios-subhead">Apple</span>
            </button>
            <button
              onClick={() => navigateTo('sso')}
              className="flex-1 py-3 rounded-xl bg-secondary flex items-center justify-center gap-2"
            >
              <span className="text-xl">G</span>
              <span className="ios-subhead">Google</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="px-6 pb-8 pt-4 safe-bottom">
        <button onClick={handleLogin} className="w-full btn-primary-glow">
          Log In
        </button>
        <p className="text-center mt-4 ios-subhead text-muted-foreground">
          Don't have an account?{' '}
          <button onClick={() => navigateTo('signup')} className="text-primary">
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}
