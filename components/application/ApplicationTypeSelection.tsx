// components/application/ApplicationTypeSelection.tsx
"use client"

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface ApplicationTypeSelectionProps {
  onSelect: (type: 'NEW' | 'READMIT') => void;
}

export default function ApplicationTypeSelection({ onSelect }: ApplicationTypeSelectionProps) {
  const [selectedType, setSelectedType] = useState<'NEW' | 'READMIT' | null>(null);

  const handleContinue = () => {
    if (selectedType) {
      onSelect(selectedType);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Start Your Application</h1>
        <p className="text-gray-600 text-lg">
          Please select the type of application that best describes your situation
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card 
          className={`p-6 cursor-pointer transition-all ${
            selectedType === 'NEW' 
              ? 'ring-2 ring-blue-600 bg-blue-50' 
              : 'hover:shadow-lg'
          }`}
          onClick={() => setSelectedType('NEW')}
        >
          <div className="flex items-start gap-4">
            <div className={`w-5 h-5 rounded-full border-2 mt-1 ${
              selectedType === 'NEW' 
                ? 'border-blue-600 bg-blue-600' 
                : 'border-gray-300'
            }`}>
              {selectedType === 'NEW' && (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">New Application</h3>
              <p className="text-gray-600 mb-4">
                I have never attended PNG Unitech before and am applying for the first time.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• First-time applicants</li>
                <li>• Transfer students from other universities</li>
                <li>• International students</li>
              </ul>
            </div>
          </div>
        </Card>

        <Card 
          className={`p-6 cursor-pointer transition-all ${
            selectedType === 'READMIT' 
              ? 'ring-2 ring-blue-600 bg-blue-50' 
              : 'hover:shadow-lg'
          }`}
          onClick={() => setSelectedType('READMIT')}
        >
          <div className="flex items-start gap-4">
            <div className={`w-5 h-5 rounded-full border-2 mt-1 ${
              selectedType === 'READMIT' 
                ? 'border-blue-600 bg-blue-600' 
                : 'border-gray-300'
            }`}>
              {selectedType === 'READMIT' && (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">Readmission</h3>
              <p className="text-gray-600 mb-4">
                I was previously enrolled at PNG Unitech and wish to return to complete my studies.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Returning after academic break</li>
                <li>• Returning after suspension</li>
                <li>• Completing unfinished degree</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg mb-6">
        <h4 className="font-semibold mb-2">Need Help Deciding?</h4>
        <p className="text-sm text-gray-600 mb-3">
          If you're unsure which option applies to you, here are some guidelines:
        </p>
        <ul className="text-sm text-gray-600 space-y-2">
          <li>
            <strong>Choose "New Application"</strong> if you have never been enrolled at PNG Unitech, 
            even if you have attended other universities.
          </li>
          <li>
            <strong>Choose "Readmission"</strong> if you were previously enrolled at PNG Unitech 
            but did not complete your program, regardless of how long ago you attended.
          </li>
        </ul>
      </div>

      <div className="flex justify-center">
        <Button 
          onClick={handleContinue}
          disabled={!selectedType}
          size="lg"
        >
          Continue with {selectedType === 'NEW' ? 'New' : 'Readmission'} Application
        </Button>
      </div>
    </div>
  );
}