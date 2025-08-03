// components/application/BackgroundCheckForm.tsx
"use client"

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '@/components/ui/Button';
import FileUpload from '@/components/ui/FileUpload';
import Alert from '@/components/ui/Alert';
import { ApplicationFormData } from '@/types/application';
import toast from 'react-hot-toast';

const backgroundCheckSchema = z.object({
  hasDisciplinaryIssues: z.boolean(),
  disciplinaryDetails: z.string().optional(),
  hasPoliceRecord: z.boolean(),
  policeRecordDetails: z.string().optional(),
}).refine((data) => {
  if (data.hasDisciplinaryIssues && !data.disciplinaryDetails) {
    return false;
  }
  if (data.hasPoliceRecord && !data.policeRecordDetails) {
    return false;
  }
  return true;
}, {
  message: "Please provide details for any 'Yes' responses",
  path: ["disciplinaryDetails"],
});

type BackgroundCheckFormData = z.infer<typeof backgroundCheckSchema>;

interface BackgroundCheckFormProps {
  data: Partial<ApplicationFormData>;
  onUpdate: (data: Partial<ApplicationFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function BackgroundCheckForm({
  data,
  onUpdate,
  onNext,
  onPrevious,
}: BackgroundCheckFormProps) {
  const [policeReportFile, setPoliceReportFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<BackgroundCheckFormData>({
    resolver: zodResolver(backgroundCheckSchema),
    defaultValues: {
      hasDisciplinaryIssues: data.hasDisciplinaryIssues || false,
      disciplinaryDetails: data.disciplinaryDetails || '',
      hasPoliceRecord: data.hasPoliceRecord || false,
      policeRecordDetails: data.policeRecordDetails || '',
    },
  });

  const hasDisciplinaryIssues = watch('hasDisciplinaryIssues');
  const hasPoliceRecord = watch('hasPoliceRecord');

  const handlePoliceReportSelect = (file: File) => {
    setPoliceReportFile(file);
  };

  const onSubmit = async (formData: BackgroundCheckFormData) => {
    let policeReportUrl = data.policeReportUrl;

    if (policeReportFile) {
      setIsUploading(true);
      try {
        const uploadFormData = new FormData();
        uploadFormData.append('file', policeReportFile);

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: uploadFormData,
        });

        if (!response.ok) throw new Error('Upload failed');

        const result = await response.json();
        policeReportUrl = result.url;
      } catch (error) {
        toast.error('Failed to upload police report');
        setIsUploading(false);
        return;
      }
      setIsUploading(false);
    }

    onUpdate({ ...formData, policeReportUrl });
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Background Check</h2>
      
      <Alert variant="info">
        PNG Unitech is committed to maintaining a safe and secure environment for all students. 
        Please answer the following questions honestly. Having a record does not automatically 
        disqualify you from admission.
      </Alert>
      
      {/* Disciplinary Issues */}
      <div className="space-y-4">
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-semibold mb-4">Academic Disciplinary History</h3>
          
          <div className="mb-4">
            <p className="text-sm text-gray-700 mb-3">
              Have you ever been subject to disciplinary action (suspension, expulsion, academic probation) 
              at any educational institution?
            </p>
            
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="false"
                  {...register('hasDisciplinaryIssues')}
                  className="mr-2"
                />
                <span>No</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="true"
                  {...register('hasDisciplinaryIssues')}
                  className="mr-2"
                />
                <span>Yes</span>
              </label>
            </div>
          </div>
          
          {hasDisciplinaryIssues && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Please provide details *
              </label>
              <textarea
                {...register('disciplinaryDetails')}
                rows={4}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe the nature of the disciplinary action, when it occurred, and any resolution..."
              />
              {errors.disciplinaryDetails && (
                <p className="mt-1 text-sm text-red-600">{errors.disciplinaryDetails.message}</p>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Police Record */}
      <div className="space-y-4">
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-semibold mb-4">Criminal Record Check</h3>
          
          <div className="mb-4">
            <p className="text-sm text-gray-700 mb-3">
              Have you ever been convicted of a criminal offense (excluding minor traffic violations)?
            </p>
            
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="false"
                  {...register('hasPoliceRecord')}
                  className="mr-2"
                />
                <span>No</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="true"
                  {...register('hasPoliceRecord')}
                  className="mr-2"
                />
                <span>Yes</span>
              </label>
            </div>
          </div>
          
          {hasPoliceRecord && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Please provide details *
                </label>
                <textarea
                  {...register('policeRecordDetails')}
                  rows={4}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe the nature of the offense, date of conviction, and any rehabilitation undertaken..."
                />
                {errors.policeRecordDetails && (
                  <p className="mt-1 text-sm text-red-600">{errors.policeRecordDetails.message}</p>
                )}
              </div>
              
              <Alert variant="warning">
                You will be required to provide an official police clearance certificate before enrollment.
              </Alert>
            </div>
          )}
        </div>
      </div>
      
      {/* Police Clearance Upload */}
      <div>
        <FileUpload
          label="Police Clearance Certificate (PDF) - Optional"
          accept=".pdf"
          maxSize={5}
          onFileSelect={handlePoliceReportSelect}
        />
        {data.policeReportUrl && !policeReportFile && (
          <p className="text-sm text-green-600 mt-2">
            ✓ Police clearance previously uploaded
          </p>
        )}
        <p className="text-xs text-gray-500 mt-1">
          You can upload this document now or provide it later if accepted
        </p>
      </div>
      
      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Confidentiality:</strong> All information provided will be treated confidentially 
          and will only be used for admission assessment purposes.
        </p>
      </div>
      
      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onPrevious}>
          Previous
        </Button>
        <Button type="submit" disabled={isUploading}>
          {isUploading ? 'Uploading...' : 'Next'}
        </Button>
      </div>
    </form>
  );
}