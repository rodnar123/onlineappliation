// components/application/ReadmitInfoForm.tsx
"use client"

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Alert from '@/components/ui/Alert';
import { ApplicationFormData } from '@/types/application';

const readmitInfoSchema = z.object({
  previousStudentId: z.string().min(5, 'Student ID is required'),
  lastProgramme: z.string().min(2, 'Previous programme is required'),
  lastYearAttended: z.number()
    .min(2000, 'Year must be 2000 or later')
    .max(new Date().getFullYear(), 'Invalid year'),
  reasonForLeaving: z.string().min(20, 'Please provide a detailed explanation (min 20 characters)'),
});

type ReadmitInfoFormData = z.infer<typeof readmitInfoSchema>;

interface ReadmitInfoFormProps {
  data: Partial<ApplicationFormData>;
  onUpdate: (data: Partial<ApplicationFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function ReadmitInfoForm({ data, onUpdate, onNext, onPrevious }: ReadmitInfoFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReadmitInfoFormData>({
    resolver: zodResolver(readmitInfoSchema),
    defaultValues: {
      previousStudentId: data.previousStudentId || '',
      lastProgramme: data.lastProgramme || '',
      lastYearAttended: data.lastYearAttended || new Date().getFullYear() - 1,
      reasonForLeaving: data.reasonForLeaving || '',
    },
  });

  const onSubmit = (formData: ReadmitInfoFormData) => {
    onUpdate(formData);
    onNext();
  };

  const reasonOptions = [
    'Academic reasons',
    'Financial difficulties',
    'Health issues',
    'Family circumstances',
    'Work commitments',
    'Personal reasons',
    'Other',
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Previous Enrollment Information</h2>
      
      <Alert variant="info">
        Please provide information about your previous enrollment at PNG Unitech. 
        This will help us process your readmission application more efficiently.
      </Alert>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Input
          label="Previous Student ID *"
          placeholder="e.g., 2019001234"
          {...register('previousStudentId')}
          error={errors.previousStudentId?.message}
        />
        
        <Input
          label="Last Year Attended *"
          type="number"
          min="2000"
          max={new Date().getFullYear()}
          {...register('lastYearAttended', { valueAsNumber: true })}
          error={errors.lastYearAttended?.message}
        />
      </div>
      
      <Input
        label="Previous Programme/Course *"
        placeholder="e.g., Bachelor of Engineering (Civil)"
        {...register('lastProgramme')}
        error={errors.lastProgramme?.message}
      />
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Reason for Leaving *
        </label>
        <textarea
          {...register('reasonForLeaving')}
          rows={4}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Please explain why you left the university and why you wish to return..."
        />
        {errors.reasonForLeaving && (
          <p className="mt-1 text-sm text-red-600">{errors.reasonForLeaving.message}</p>
        )}
      </div>
      
      <div className="bg-yellow-50 p-4 rounded-lg">
        <p className="text-sm text-yellow-800">
          <strong>Note:</strong> Your readmission is subject to approval by the academic board. 
          Additional documentation may be required based on your reason for leaving.
        </p>
      </div>
      
      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onPrevious}>
          Back to Selection
        </Button>
        <Button type="submit">Next</Button>
      </div>
    </form>
  );
}