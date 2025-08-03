// components/application/PersonalInfoForm.tsx
"use client"

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import FileUpload from '@/components/ui/FileUpload';
import { ApplicationFormData } from '@/types/application';
import toast from 'react-hot-toast';

const personalInfoSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  dateOfBirth: z.string().refine((date) => {
    const age = new Date().getFullYear() - new Date(date).getFullYear();
    return age >= 16;
  }, 'You must be at least 16 years old'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  phone: z.string().regex(/^\+675\d{8}$/, 'Please enter a valid PNG phone number'),
  email: z.string().email('Please enter a valid email'),
  nationalId: z.string().optional(),
  citizenship: z.string().min(2, 'Citizenship is required'),
  residentialAddress: z.string().min(10, 'Please enter your full residential address'),
  postalAddress: z.string().optional(),
});

type PersonalInfoFormData = z.infer<typeof personalInfoSchema>;

interface PersonalInfoFormProps {
  data: Partial<ApplicationFormData>;
  onUpdate: (data: Partial<ApplicationFormData>) => void;
  onNext: () => void;
  onPrevious: () => void; // Added this prop
}

export default function PersonalInfoForm({ data, onUpdate, onNext, onPrevious }: PersonalInfoFormProps) {
  const [idPhoto, setIdPhoto] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      dateOfBirth: data.dateOfBirth || '',
      gender: data.gender || 'MALE',
      phone: data.phone || '+675',
      email: data.email || '',
      nationalId: data.nationalId || '',
      citizenship: data.citizenship || 'Papua New Guinea',
      residentialAddress: data.residentialAddress || '',
      postalAddress: data.postalAddress || '',
    },
  });

  const handlePhotoSelect = (file: File) => {
    // Validate image file
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      toast.error('Please upload a JPEG or PNG image');
      return;
    }
    setIdPhoto(file);
  };

  const onSubmit = async (formData: PersonalInfoFormData) => {
    if (!idPhoto && !data.idPhotoUrl) {
      toast.error('Please upload your ID photo');
      return;
    }

    let idPhotoUrl = data.idPhotoUrl;

    if (idPhoto) {
      setIsUploading(true);
      try {
        const uploadFormData = new FormData();
        uploadFormData.append('file', idPhoto);

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: uploadFormData,
        });

        if (!response.ok) throw new Error('Upload failed');

        const result = await response.json();
        idPhotoUrl = result.url;
      } catch (error) {
        toast.error('Failed to upload ID photo');
        setIsUploading(false);
        return;
      }
      setIsUploading(false);
    }

    onUpdate({ ...formData, idPhotoUrl });
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Personal Information</h2>
      
      <div className="mb-6">
        <FileUpload
          label="ID Photo *"
          accept="image/jpeg,image/jpg,image/png"
          maxSize={2}
          onFileSelect={handlePhotoSelect}
          error={!idPhoto && !data.idPhotoUrl ? 'ID photo is required' : ''}
        />
        {data.idPhotoUrl && !idPhoto && (
          <p className="text-sm text-green-600 mt-2">
            ✓ ID photo previously uploaded
          </p>
        )}
        <p className="text-xs text-gray-500 mt-1">
          Please upload a recent passport-style photo (JPEG/PNG, max 2MB)
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Input
          label="First Name *"
          {...register('firstName')}
          error={errors.firstName?.message}
        />
        
        <Input
          label="Last Name *"
          {...register('lastName')}
          error={errors.lastName?.message}
        />
        
        <Input
          label="Date of Birth *"
          type="date"
          {...register('dateOfBirth')}
          error={errors.dateOfBirth?.message}
        />
        
        <Select
          label="Gender *"
          {...register('gender')}
          error={errors.gender?.message}
          options={[
            { value: 'MALE', label: 'Male' },
            { value: 'FEMALE', label: 'Female' },
            { value: 'OTHER', label: 'Other' },
          ]}
        />
        
        <Input
          label="Phone Number *"
          placeholder="+675XXXXXXXX"
          {...register('phone')}
          error={errors.phone?.message}
        />
        
        <Input
          label="Email *"
          type="email"
          {...register('email')}
          error={errors.email?.message}
          disabled
        />
        
        <Input
          label="National ID (Optional)"
          {...register('nationalId')}
          error={errors.nationalId?.message}
        />
        
        <Input
          label="Citizenship *"
          {...register('citizenship')}
          error={errors.citizenship?.message}
        />
      </div>
      
      <div className="space-y-4">
        <Input
          label="Residential Address *"
          {...register('residentialAddress')}
          error={errors.residentialAddress?.message}
          placeholder="House/Street, District, Province"
        />
        
        <Input
          label="Postal Address (if different)"
          {...register('postalAddress')}
          error={errors.postalAddress?.message}
          placeholder="P.O. Box or Private Mail Bag"
        />
      </div>
      
      <div className="flex justify-between">
        <Button type="button" variant="secondary" onClick={onPrevious}>
          Previous
        </Button>
        <Button type="submit" disabled={isUploading}>
          {isUploading ? 'Uploading...' : 'Next'}
        </Button>
      </div>
    </form>
  );
}