import React, { useState } from 'react';
import { CheckIcon, XMarkIcon, ClockIcon, CalendarIcon } from '@heroicons/react/24/outline';

const eventTypes = [
  { id: 'wedding', name: 'Wedding' },
  { id: 'birthday', name: 'Birthday' },
  { id: 'corporate', name: 'Corporate' },
  { id: 'conference', name: 'Conference' },
];

const themes = [
  { id: 'modern', name: 'Modern' },
  { id: 'classic', name: 'Classic' },
  { id: 'rustic', name: 'Rustic' },
  { id: 'beach', name: 'Beach' },
  { id: 'vintage', name: 'Vintage' },
  { id: 'garden', name: 'Garden' },
];

const features = [
  { id: 'live-music', name: 'Live Music' },
  { id: 'photography', name: 'Photography' },
  { id: 'catering', name: 'Catering' },
  { id: 'decor', name: 'Decor' },
  { id: 'lighting', name: 'Lighting' },
  { id: 'dj', name: 'DJ' },
  { id: 'security', name: 'Security' },
];

function FeatureToggle({ feature, isSelected, onToggle }) {
  return (
    <button
      type="button"
      onClick={() => onToggle(!isSelected)}
      className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
        isSelected
          ? 'bg-purple-600 text-white border-purple-600'
          : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
      }`}
    >
      {feature.name}
    </button>
  );
}

function ThemeOption({ theme, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`py-3 px-4 rounded-lg border text-sm font-medium ${
        isSelected
          ? 'bg-purple-600 text-white border-purple-600'
          : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
      }`}
    >
      {theme.name}
    </button>
  );
}

function Spinner({ className }) {
  return (
    <svg className={`animate-spin h-5 w-5 text-white ${className || ''}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

function PlanSection({ title, items, onEdit }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-lg font-semibold">{title}</h4>
        {onEdit && (
          <button
            onClick={onEdit}
            className="text-purple-600 hover:text-purple-800 text-sm font-medium"
          >
            Edit
          </button>
        )}
      </div>
      <ul className="list-disc pl-6 space-y-1">
        {items.map((item, idx) => (
          <li key={idx} className="text-gray-700">{typeof item === 'string' ? item : item.name || JSON.stringify(item)}</li>
        ))}
      </ul>
    </div>
  );
}

export default function EventCustomizer() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    eventType: '',
    budget: 5000,
    guests: 50,
    theme: 'modern',
    // ... other fields
  });
  
  const [suggestions, setSuggestions] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateSuggestions = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/ai-suggestions', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setSuggestions(data);
      setStep(4); // Jump to results
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Progress bar */}
          <div className="h-2 bg-gray-200">
            <div
              className="h-full bg-purple-600 transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
          
          {/* Step content */}
          <div className="p-8">
            {step === 1 && (
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-6">Let's Plan Your Perfect Event</h2>
                <p className="text-gray-600 mb-8 max-w-lg mx-auto">
                  Our AI will create a customized event plan based on your preferences.
                  Answer a few questions to get started.
                </p>
                <button
                  onClick={() => setStep(2)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-8 rounded-lg transition-colors shadow-lg"
                >
                  Get Started
                </button>
              </div>
            )}
            
            {step === 2 && (
              <div>
                <h3 className="text-2xl font-semibold mb-6">Event Basics</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Event Type
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {eventTypes.map((type) => (
                        <button
                          key={type.id}
                          onClick={() => setFormData({...formData, eventType: type.id})}
                          className={`py-3 px-4 rounded-lg border text-sm font-medium ${
                            formData.eventType === type.id
                              ? 'bg-purple-600 text-white border-purple-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
                          }`}
                        >
                          {type.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Budget (${formData.budget.toLocaleString()})
                    </label>
                    <input
                      type="range"
                      min="1000"
                      max="50000"
                      step="500"
                      value={formData.budget}
                      onChange={(e) => setFormData({...formData, budget: Number(e.target.value)})}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>$1,000</span>
                      <span>$50,000+</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Guests
                    </label>
                    <div className="flex items-center">
                      <button
                        onClick={() => setFormData({...formData, guests: Math.max(10, formData.guests - 10)})}
                        className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                      >
                        -
                      </button>
                      <div className="mx-4 text-lg font-medium">{formData.guests}</div>
                      <button
                        onClick={() => setFormData({...formData, guests: formData.guests + 10})}
                        className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between mt-8">
                  <button
                    onClick={() => setStep(1)}
                    className="text-purple-600 font-medium hover:text-purple-700"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-6 rounded-lg transition-colors shadow-lg"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}
            
            {step === 3 && (
              <div>
                <h3 className="text-2xl font-semibold mb-6">Event Preferences</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Theme
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {themes.map((theme) => (
                        <ThemeOption
                          key={theme.id}
                          theme={theme}
                          isSelected={formData.theme === theme.id}
                          onSelect={() => setFormData({...formData, theme: theme.id})}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Must-Have Features
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {features.map((feature) => (
                        <FeatureToggle
                          key={feature.id}
                          feature={feature}
                          isSelected={formData.features?.includes(feature.id)}
                          onToggle={(isSelected) => {
                            const features = formData.features || [];
                            setFormData({
                              ...formData,
                              features: isSelected
                                ? [...features, feature.id]
                                : features.filter(id => id !== feature.id)
                            });
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between mt-8">
                  <button
                    onClick={() => setStep(2)}
                    className="text-purple-600 font-medium hover:text-purple-700"
                  >
                    Back
                  </button>
                  <button
                    onClick={generateSuggestions}
                    disabled={isGenerating}
                    className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-medium py-2 px-6 rounded-lg transition-colors shadow-lg flex items-center"
                  >
                    {isGenerating ? (
                      <>
                        <Spinner className="mr-2" />
                        Generating...
                      </>
                    ) : (
                      'Generate Plan'
                    )}
                  </button>
                </div>
              </div>
            )}
            
            {step === 4 && suggestions && (
              <div>
                <h3 className="text-2xl font-semibold mb-6">Your Custom Event Plan</h3>
                <p className="text-gray-600 mb-6">
                  Based on your preferences, here's what we recommend for your {formData.eventType} event:
                </p>
                
                <div className="space-y-8">
                  <PlanSection
                    title="Venue"
                    items={suggestions.venues}
                    onEdit={() => setStep(2)}
                  />
                  
                  <PlanSection
                    title="Catering"
                    items={suggestions.catering}
                    onEdit={() => setStep(2)}
                  />
                  
                  <PlanSection
                    title="Entertainment"
                    items={suggestions.entertainment}
                    onEdit={() => setStep(2)}
                  />
                  
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold mb-4">Budget Breakdown</h4>
                    <div className="space-y-3">
                      {suggestions.budget.map((item) => (
                        <div key={item.category} className="flex justify-between">
                          <span className="text-gray-600">{item.category}</span>
                          <span className="font-medium">${item.amount.toLocaleString()}</span>
                        </div>
                      ))}
                      <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between font-semibold">
                        <span>Total</span>
                        <span>${suggestions.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <button
                    onClick={() => setStep(1)}
                    className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-3 px-6 rounded-lg transition-colors shadow-sm flex-1"
                  >
                    Start Over
                  </button>
                  <button
                    onClick={() => {/* Save plan */}}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-lg flex-1"
                  >
                    Save Plan
                  </button>
                  <button
                    onClick={() => {/* Book now */}}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-lg flex-1"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
