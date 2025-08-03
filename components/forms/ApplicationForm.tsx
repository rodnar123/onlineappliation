import { useState } from 'react';
import { useForm } from 'react-hook-form';

const steps = ['Personal Info', 'Academic Background', 'Documents'];

export default function ApplicationForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data: any) => {
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Submission failed');
      // Handle success
    } catch (error) {
      // Handle error
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="mb-8">
        {steps.map((step, index) => (
          <span key={step} className={`${currentStep === index ? 'text-blue-600' : 'text-gray-400'}`}>
            {step} {index < steps.length - 1 ? ' > ' : ''}
          </span>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {currentStep === 0 && (
          <div className="space-y-4">
            <input {...register('firstName', { required: true })} placeholder="First Name" />
            <input {...register('lastName', { required: true })} placeholder="Last Name" />
            {/* Add more personal info fields */}
          </div>
        )}
        
        {currentStep === 1 && (
          <div className="space-y-4">
            <input {...register('school', { required: true })} placeholder="Previous School" />
            <input {...register('gpa', { required: true })} placeholder="GPA" type="number" />
            {/* Add more academic fields */}
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-4">
            <input type="file" {...register('transcript')} />
            <input type="file" {...register('certificate')} />
            {/* Add more document upload fields */}
          </div>
        )}

        <div className="mt-6 flex justify-between">
          {currentStep > 0 && (
            <button type="button" onClick={() => setCurrentStep(c => c - 1)}>
              Previous
            </button>
          )}
          {currentStep < steps.length - 1 ? (
            <button type="button" onClick={() => setCurrentStep(c => c + 1)}>
              Next
            </button>
          ) : (
            <button type="submit">Submit Application</button>
          )}
        </div>
      </form>
    </div>
  );
}
