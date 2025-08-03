// app/(protected)/application/new/page.tsx
"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import ApplicationTypeSelection from '@/components/application/ApplicationTypeSelection';
import ReadmitInfoForm from '@/components/application/ReadmitInfoForm';
import PersonalInfoForm from '@/components/application/PersonalInfoForm';
import NextOfKinForm from '@/components/application/NextOfKinForm';
import AcademicHistoryForm from '@/components/application/AcademicHistoryForm';
import BackgroundCheckForm from '@/components/application/BackgroundCheckForm';
import ReferencesForm from '@/components/application/ReferencesForm';
import ProgramSelectionForm from '@/components/application/ProgramSelectionForm';
import ReviewDeclaration from '@/components/application/ReviewDeclaration';
import FormProgress from '@/components/application/FormProgress';
import { ApplicationFormData } from '@/types/application';
import { useAutoSave } from '@/hooks/useAutoSave';
import Card from '@/components/ui/Card';
import Alert from '@/components/ui/Alert';
import toast from 'react-hot-toast';

const AUTOSAVE_KEY = 'unitech_application_draft';

export default function NewApplicationPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [applicationType, setApplicationType] = useState<'NEW' | 'READMIT' | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [hasDraft, setHasDraft] = useState(false);
  
  // UPDATED SECTION - Added all personal info fields with default values
  const [formData, setFormData] = useState<Partial<ApplicationFormData>>({
    email: session?.user?.email || '',
    // Personal Info fields
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'MALE',
    phone: '+675',
    nationalId: '',
    citizenship: 'Papua New Guinea',
    residentialAddress: '',
    postalAddress: '',
    // References
    references: [
      { name: '', position: '', organization: '', email: '', phone: '+675', relationship: '', yearsKnown: 1 },
      { name: '', position: '', organization: '', email: '', phone: '+675', relationship: '', yearsKnown: 1 }
    ],
    // Background check
    hasDisciplinaryIssues: false,
    hasPoliceRecord: false,
  });

  const { loadFromLocalStorage, clearLocalStorage } = useAutoSave(
    AUTOSAVE_KEY,
    { ...formData, applicationType },
    2000
  );



  useEffect(() => {
    const savedData = loadFromLocalStorage();
    if (savedData?.applicationType) {
      setHasDraft(true);
      // Don't automatically load - let user choose
    }
  }, []);

  const updateFormData = (data: Partial<ApplicationFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleApplicationTypeSelect = (type: 'NEW' | 'READMIT') => {
    setApplicationType(type);
    updateFormData({ applicationType: type });
    setCurrentStep(1);
  };

  const handleNext = () => {
    const totalSteps = getTotalSteps();
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    } else if (currentStep === 1) {
      setApplicationType(null);
      setCurrentStep(0);
    }
  };

  const handleSubmit = async (finalData: ApplicationFormData) => {
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalData),
      });

      if (!response.ok) throw new Error('Failed to submit application');

      const result = await response.json();
      clearLocalStorage();
      toast.success('Application submitted successfully!');
      router.push(`/application/${result.id}`);
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
    }
  };

  const getTotalSteps = () => {
    return applicationType === 'READMIT' ? 8 : 7;
  };

  const getSteps = () => {
    if (applicationType === 'READMIT') {
      return [
        'Readmit Info',
        'Personal Info',
        'Next of Kin',
        'Academic History',
        'Background Check',
        'References',
        'Program Selection',
        'Review & Submit',
      ];
    }
    return [
      'Personal Info',
      'Next of Kin',
      'Academic History',
      'Background Check',
      'References',
      'Program Selection',
      'Review & Submit',
    ];
  };

  if (!applicationType) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <ApplicationTypeSelection onSelect={handleApplicationTypeSelect} />
        {hasDraft && (
          <div className="mt-4">
            <Alert variant="info" className="flex justify-between items-center">
              <span>You have a draft application saved.</span>
              <div className="space-x-2">
                <button
                  onClick={() => {
                    const savedData = loadFromLocalStorage();
                    if (savedData?.applicationType) {
                      setApplicationType(savedData.applicationType);
                      setFormData(savedData);
                      setCurrentStep(1); // Or wherever they left off
                      toast.success('Draft application loaded');
                    }
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
                >
                  Resume Draft
                </button>
                <button
                  onClick={() => {
                    clearLocalStorage();
                    setHasDraft(false);
                    toast.success('Draft cleared');
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm"
                >
                  Delete Draft
                </button>
              </div>
            </Alert>
          </div>
        )}
      </div>
    );
  }

  const steps = getSteps();
  const totalSteps = getTotalSteps();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold">
            {applicationType === 'READMIT' ? 'Readmission' : 'New'} Application
          </h1>
          <span className="text-sm text-gray-500">
            Draft saved automatically
          </span>
        </div>
        
        {applicationType === 'READMIT' && (
          <Alert variant="info">
            As a returning student, some of your previous information may be used to expedite your application.
            Please ensure all information is current and accurate.
          </Alert>
        )}
      </div>
      
      <FormProgress 
        currentStep={currentStep} 
        totalSteps={totalSteps} 
        steps={steps}
      />

      <div className="bg-white rounded-lg shadow-md p-8 mt-8">
        {applicationType === 'READMIT' && currentStep === 1 && (
          <ReadmitInfoForm
            data={formData}
            onUpdate={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )}
        
        {((applicationType === 'NEW' && currentStep === 1) || 
          (applicationType === 'READMIT' && currentStep === 2)) && (
          <PersonalInfoForm
            data={formData}
            onUpdate={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )}
        
        {((applicationType === 'NEW' && currentStep === 2) || 
          (applicationType === 'READMIT' && currentStep === 3)) && (
          <NextOfKinForm
            data={formData}
            onUpdate={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )}
        
        {((applicationType === 'NEW' && currentStep === 3) || 
          (applicationType === 'READMIT' && currentStep === 4)) && (
          <AcademicHistoryForm
            data={formData}
            onUpdate={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
            isReadmit={applicationType === 'READMIT'}
          />
        )}
        
        {((applicationType === 'NEW' && currentStep === 4) || 
          (applicationType === 'READMIT' && currentStep === 5)) && (
          <BackgroundCheckForm
            data={formData}
            onUpdate={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )}
        
        {((applicationType === 'NEW' && currentStep === 5) || 
          (applicationType === 'READMIT' && currentStep === 6)) && (
          <ReferencesForm
            data={formData}
            onUpdate={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )}
        
        {((applicationType === 'NEW' && currentStep === 6) || 
          (applicationType === 'READMIT' && currentStep === 7)) && (
          <ProgramSelectionForm
            data={formData}
            onUpdate={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )}
        
        {((applicationType === 'NEW' && currentStep === 7) || 
          (applicationType === 'READMIT' && currentStep === 8)) && (
          <ReviewDeclaration
            data={formData as ApplicationFormData}
            onPrevious={handlePrevious}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  );
}