// components/application/ReferencesForm.tsx
"use client"

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { ApplicationFormData, ReferenceData } from '@/types/application';

const referenceSchema = z.object({
  name: z.string().min(3, 'Name is required'),
  position: z.string().min(2, 'Position is required'),
  organization: z.string().min(2, 'Organization is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().regex(/^\+675\d{8}$/, 'Valid PNG phone number required'),
  relationship: z.string().min(5, 'Please describe how they know you'),
  yearsKnown: z.number().min(1, 'Must be at least 1 year').max(50),
});

const referencesFormSchema = z.object({
  references: z.array(referenceSchema).length(2, 'Exactly 2 references required'),
});

type ReferencesFormData = z.infer<typeof referencesFormSchema>;

interface ReferencesFormProps {
  data: Partial<ApplicationFormData>;
  onUpdate: (data: Partial<ApplicationFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function ReferencesForm({ data, onUpdate, onNext, onPrevious }: ReferencesFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ReferencesFormData>({
    resolver: zodResolver(referencesFormSchema),
    defaultValues: {
      references: data.references || [
        { name: '', position: '', organization: '', email: '', phone: '+675', relationship: '', yearsKnown: 1 },
        { name: '', position: '', organization: '', email: '', phone: '+675', relationship: '', yearsKnown: 1 }
      ],
    },
  });

  const { fields } = useFieldArray({
    control,
    name: 'references',
  });

  const onSubmit = (formData: ReferencesFormData) => {
    onUpdate(formData);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">References</h2>
      
      <p className="text-gray-600 mb-4">
        Please provide details of two professional or academic references who can vouch for your character and abilities.
        These should not be family members.
      </p>
      
      {fields.map((field, index) => (
        <Card key={field.id} className="p-6">
          <h3 className="text-lg font-semibold mb-4">Reference {index + 1}</h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="Full Name *"
              {...register(`references.${index}.name`)}
              error={errors.references?.[index]?.name?.message}
            />
            
            <Input
              label="Position/Title *"
              {...register(`references.${index}.position`)}
              error={errors.references?.[index]?.position?.message}
            />
            
            <Input
              label="Organization *"
              {...register(`references.${index}.organization`)}
              error={errors.references?.[index]?.organization?.message}
            />
            
            <Input
              label="Email *"
              type="email"
              {...register(`references.${index}.email`)}
              error={errors.references?.[index]?.email?.message}
            />
            
            <Input
              label="Phone Number *"
              placeholder="+675XXXXXXXX"
              {...register(`references.${index}.phone`)}
              error={errors.references?.[index]?.phone?.message}
            />
            
            <Input
              label="Years Known *"
              type="number"
              min="1"
              {...register(`references.${index}.yearsKnown`, { valueAsNumber: true })}
              error={errors.references?.[index]?.yearsKnown?.message}
            />
          </div>
          
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              How do they know you? *
            </label>
            <textarea
              {...register(`references.${index}.relationship`)}
              rows={3}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="E.g., 'Mr. Smith was my mathematics teacher for 3 years at XYZ High School'"
            />
            {errors.references?.[index]?.relationship && (
              <p className="mt-1 text-sm text-red-600">
                {errors.references[index]?.relationship?.message}
              </p>
            )}
          </div>
        </Card>
      ))}
      
      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onPrevious}>
          Previous
        </Button>
        <Button type="submit">Next</Button>
      </div>
    </form>
  );
}