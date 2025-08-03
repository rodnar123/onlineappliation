import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { applicationFormSchema } from '@/lib/validations/application';
import { PersonalInfoForm } from './PersonalInfoForm';
import { AcademicHistoryForm } from './AcademicHistoryForm';
import { ProgramSelectionForm } from './ProgramSelectionForm';
import { ReviewDeclaration } from './ReviewDeclaration';
import Button from '../ui/Button';


const formSteps = ['Personal Info', 'Academic History', 'Program Selection', 'Review'];

export function ApplicationForm() {
  const [step, setStep] = useState(0);
  const methods = useForm({
    resolver: zodResolver(applicationFormSchema),
    mode: 'onChange'
  });

  const onSubmit = async (data: any) => {
    if (step < formSteps.length - 1) {
      setStep(step + 1);
      return;
    }
    // Handle final submission
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        {/* Form progress indicator */}
        <div className="mb-8">
          {formSteps.map((formStep, index) => (
            <div
              key={formStep}
              className={`inline-block px-4 py-2 rounded-full ${
                index === step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
              }`}
            >
              {formStep}
            </div>
          ))}
        </div>

        {/* Form steps */}
        <div className="space-y-8">
          {step === 0 && <PersonalInfoForm />}
          {step === 1 && <AcademicHistoryForm />}
          {step === 2 && <ProgramSelectionForm />}
          {step === 3 && <ReviewDeclaration />}
        </div>

        {/* Navigation buttons */}
        <div className="mt-8 flex justify-between">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep(step - 1)}
            disabled={step === 0}
          >
            Previous
          </Button>
          <Button type="submit">
            {step === formSteps.length - 1 ? 'Submit Application' : 'Next'}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
