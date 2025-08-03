"use client"

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { ApplicationFormData } from '@/types/application';
import { PROGRAMS } from '@/lib/constants';

const programSelectionSchema = z.object({
  faculty: z.string().min(1, 'Faculty is required'),
  department: z.string().min(1, 'Department is required'),
  programType: z.enum(['UNDERGRADUATE', 'POSTGRADUATE', 'DIPLOMA']),
  yearLevel: z.number().min(1).max(4),
  semester: z.string().min(1, 'Semester is required'),
});

type ProgramSelectionFormData = z.infer<typeof programSelectionSchema>;

interface ProgramSelectionFormProps {
  data: Partial<ApplicationFormData>;
  onUpdate: (data: Partial<ApplicationFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function ProgramSelectionForm({
  data,
  onUpdate,
  onNext,
  onPrevious,
}: ProgramSelectionFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProgramSelectionFormData>({
    resolver: zodResolver(programSelectionSchema),
    defaultValues: {
      faculty: data.faculty || '',
      department: data.department || '',
      programType: data.programType || 'UNDERGRADUATE',
      yearLevel: data.yearLevel || 1,
      semester: data.semester || 'Semester 1',
    },
  });

  const selectedFaculty = watch('faculty');
  const selectedProgramType = watch('programType');
  
  const departments = selectedFaculty ? PROGRAMS[selectedFaculty] || [] : [];
  const maxYearLevel = selectedProgramType === 'POSTGRADUATE' ? 2 : 4;

  const onSubmit = (formData: ProgramSelectionFormData) => {
    onUpdate(formData);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Program Selection</h2>
      
      <Select
        label="Faculty"
        {...register('faculty')}
        error={errors.faculty?.message}
        options={[
          { value: '', label: 'Select Faculty' },
          ...Object.keys(PROGRAMS).map(faculty => ({
            value: faculty,
            label: faculty,
          })),
        ]}
      />
      
      <Select
        label="Department"
        {...register('department')}
        error={errors.department?.message}
        disabled={!selectedFaculty}
        options={[
          { value: '', label: 'Select Department' },
          ...departments.map(dept => ({
            value: dept,
            label: dept,
          })),
        ]}
      />
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Program Type
        </label>
        <div className="space-y-2">
          {['UNDERGRADUATE', 'POSTGRADUATE', 'DIPLOMA'].map((type) => (
            <label key={type} className="flex items-center">
              <input
                type="radio"
                value={type}
                {...register('programType')}
                className="mr-2"
              />
              <span>{type.charAt(0) + type.slice(1).toLowerCase()}</span>
            </label>
          ))}
        </div>
        {errors.programType && (
          <p className="mt-1 text-sm text-red-600">{errors.programType.message}</p>
        )}
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Select
          label="Year Level"
          {...register('yearLevel', { valueAsNumber: true })}
          error={errors.yearLevel?.message}
          options={Array.from({ length: maxYearLevel }, (_, i) => ({
            value: String(i + 1),
            label: `Year ${i + 1}`,
          }))}
        />
        
        <Select
          label="Semester"
          {...register('semester')}
          error={errors.semester?.message}
          options={[
            { value: 'Semester 1', label: 'Semester 1' },
            { value: 'Semester 2', label: 'Semester 2' },
          ]}
        />
      </div>
      
      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onPrevious}>
          Previous
        </Button>
        <Button type="submit">Next</Button>
      </div>
    </form>
  );
}