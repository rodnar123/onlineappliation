// components/application/NextOfKinForm.tsx
"use client"

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { ApplicationFormData } from '@/types/application';

const nextOfKinSchema = z.object({
  nextOfKinName: z.string().min(3, 'Full name is required'),
  nextOfKinRelationship: z.string().min(2, 'Relationship is required'),
  nextOfKinPhone: z.string().regex(/^\+675\d{8}$/, 'Please enter a valid PNG phone number'),
  nextOfKinEmail: z.string().email('Please enter a valid email').optional().or(z.literal('')),
  nextOfKinAddress: z.string().min(10, 'Please enter the full address'),
});

type NextOfKinFormData = z.infer<typeof nextOfKinSchema>;

interface NextOfKinFormProps {
  data: Partial<ApplicationFormData>;
  onUpdate: (data: Partial<ApplicationFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function NextOfKinForm({ data, onUpdate, onNext, onPrevious }: NextOfKinFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NextOfKinFormData>({
    resolver: zodResolver(nextOfKinSchema),
    defaultValues: {
      nextOfKinName: data.nextOfKinName || '',
      nextOfKinRelationship: data.nextOfKinRelationship || '',
      nextOfKinPhone: data.nextOfKinPhone || '+675',
      nextOfKinEmail: data.nextOfKinEmail || '',
      nextOfKinAddress: data.nextOfKinAddress || '',
    },
  });

  const onSubmit = (formData: NextOfKinFormData) => {
    onUpdate(formData);
    onNext();
  };

  const relationshipOptions = [
    { value: 'Parent', label: 'Parent' },
    { value: 'Spouse', label: 'Spouse' },
    { value: 'Sibling', label: 'Sibling' },
    { value: 'Guardian', label: 'Guardian' },
    { value: 'Other', label: 'Other' },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Next of Kin Information</h2>
      
      <p className="text-gray-600 mb-4">
        Please provide details of your next of kin who we can contact in case of emergency.
      </p>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Input
          label="Full Name *"
          {...register('nextOfKinName')}
          error={errors.nextOfKinName?.message}
        />
        
        <Select
          label="Relationship *"
          {...register('nextOfKinRelationship')}
          error={errors.nextOfKinRelationship?.message}
          options={relationshipOptions}
        />
        
        <Input
          label="Phone Number *"
          placeholder="+675XXXXXXXX"
          {...register('nextOfKinPhone')}
          error={errors.nextOfKinPhone?.message}
        />
        
        <Input
          label="Email (Optional)"
          type="email"
          {...register('nextOfKinEmail')}
          error={errors.nextOfKinEmail?.message}
        />
      </div>
      
      <Input
        label="Full Address *"
        {...register('nextOfKinAddress')}
        error={errors.nextOfKinAddress?.message}
        placeholder="House/Street, District, Province"
      />
      
      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onPrevious}>
          Previous
        </Button>
        <Button type="submit">Next</Button>
      </div>
    </form>
  );
}