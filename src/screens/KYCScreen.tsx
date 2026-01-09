import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { ScreenHeader } from '@/components/ScreenHeader';
import { ChevronDown, Check } from 'lucide-react';

const countries = [
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', currency: 'ZAR', timezone: 'Africa/Johannesburg' },
  { code: 'NA', name: 'Namibia', flag: '🇳🇦', currency: 'NAD', timezone: 'Africa/Windhoek' },
  { code: 'BW', name: 'Botswana', flag: '🇧🇼', currency: 'BWP', timezone: 'Africa/Gaborone' },
  { code: 'ZW', name: 'Zimbabwe', flag: '🇿🇼', currency: 'ZWL', timezone: 'Africa/Harare' },
];

export function KYCScreen() {
  const { navigateTo } = useApp();
  const [name, setName] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  const handleContinue = () => {
    navigateTo('onboarding-income');
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <ScreenHeader title="About You" showBack />
      
      <div className="flex-1 px-6 py-4 overflow-auto hide-scrollbar">
        <p className="ios-subhead text-muted-foreground mb-6">
          Help us personalize your experience
        </p>

        {/* Name Input */}
        <div className="mb-6">
          <label className="ios-caption text-muted-foreground mb-2 block">Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-ios"
          />
        </div>

        {/* Country Selector */}
        <div className="mb-6">
          <label className="ios-caption text-muted-foreground mb-2 block">Country</label>
          <button
            onClick={() => setShowCountryPicker(!showCountryPicker)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-secondary"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{selectedCountry.flag}</span>
              <span className="ios-body">{selectedCountry.name}</span>
            </div>
            <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${showCountryPicker ? 'rotate-180' : ''}`} />
          </button>
          
          {showCountryPicker && (
            <div className="mt-2 rounded-xl bg-secondary overflow-hidden">
              {countries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => {
                    setSelectedCountry(country);
                    setShowCountryPicker(false);
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{country.flag}</span>
                    <span className="ios-body">{country.name}</span>
                  </div>
                  {selectedCountry.code === country.code && (
                    <Check className="w-5 h-5 text-primary" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Currency (Auto-selected) */}
        <div className="mb-6">
          <label className="ios-caption text-muted-foreground mb-2 block">Currency</label>
          <div className="px-4 py-3 rounded-xl bg-secondary flex items-center justify-between">
            <span className="ios-body">{selectedCountry.currency}</span>
            <span className="ios-caption text-muted-foreground">Auto-detected</span>
          </div>
        </div>

        {/* Timezone (Auto-selected) */}
        <div className="mb-6">
          <label className="ios-caption text-muted-foreground mb-2 block">Timezone</label>
          <div className="px-4 py-3 rounded-xl bg-secondary flex items-center justify-between">
            <span className="ios-body">{selectedCountry.timezone}</span>
            <span className="ios-caption text-muted-foreground">Auto-detected</span>
          </div>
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
