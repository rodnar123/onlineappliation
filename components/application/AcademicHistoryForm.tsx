// components/application/AcademicHistoryForm.tsx
"use client"

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import FileUpload from '@/components/ui/FileUpload';
import Alert from '@/components/ui/Alert';
import { ApplicationFormData } from '@/types/application';
import toast from 'react-hot-toast';

const academicHistorySchema = z.object({
  previousSchool: z.string().min(2, 'School name is required'),
  graduationYear: z.number().min(2000).max(new Date().getFullYear()),
  gpa: z.number().min(0).max(4.0),
});

type AcademicHistoryFormData = z.infer<typeof academicHistorySchema>;

interface AcademicHistoryFormProps {
  data: Partial<ApplicationFormData>;
  onUpdate: (data: Partial<ApplicationFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
  isReadmit?: boolean;
}

export default function AcademicHistoryForm({
  data,
  onUpdate,
  onNext,
  onPrevious,
  isReadmit = false,
}: AcademicHistoryFormProps) {
  const [transcriptFile, setTranscriptFile] = useState<File | null>(null);
  const [certificateFile, setCertificateFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AcademicHistoryFormData>({
    resolver: zodResolver(academicHistorySchema),
    defaultValues: {
      previousSchool: data.previousSchool || '',
      graduationYear: data.graduationYear || new Date().getFullYear(),
      gpa: data.gpa || 0,
    },
  });

  const handleTranscriptSelect = (file: File) => {
    setTranscriptFile(file);
  };

  const handleCertificateSelect = (file: File) => {
    setCertificateFile(file);
  };

  const uploadFile = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) throw new Error('Upload failed');

    const result = await response.json();
    return result.url;
  };

  const onSubmit = async (formData: AcademicHistoryFormData) => {
    // For readmit students, transcripts might be optional if we have them on file
    if (!isReadmit) {
      if (!transcriptFile && !data.transcriptUrl) {
        toast.error('Please upload your transcript');
        return;
      }

      if (!certificateFile && !data.certificateUrl) {
        toast.error('Please upload your school certificate');
        return;
      }
    }

    setIsUploading(true);
    try {
      let transcriptUrl = data.transcriptUrl;
      let certificateUrl = data.certificateUrl;

      if (transcriptFile) {
        transcriptUrl = await uploadFile(transcriptFile);
      }

      if (certificateFile) {
        certificateUrl = await uploadFile(certificateFile);
      }

      onUpdate({ ...formData, transcriptUrl, certificateUrl });
      onNext();
    } catch (error) {
      toast.error('Failed to upload documents. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Academic History</h2>
      
      {isReadmit && (
        <Alert variant="info">
          As a returning student, you may not need to resubmit all documents if they are already on file. 
          However, please upload any new academic credentials earned since you last attended.
        </Alert>
      )}
      
      <Input
        label={isReadmit ? "Most Recent School/Institution *" : "Previous School/Institution *"}
        {...register('previousSchool')}
        error={errors.previousSchool?.message}
      />
      
      <div className="grid md:grid-cols-2 gap-6">
        <Input
          label="Graduation Year *"
          type="number"
          {...register('graduationYear', { valueAsNumber: true })}
          error={errors.graduationYear?.message}
        />
        
        <Input
          label="GPA (0.0 - 4.0) *"
          type="number"
          step="0.1"
          {...register('gpa', { valueAsNumber: true })}
          error={errors.gpa?.message}
        />
      </div>
      
      <div className="space-y-6">
        <div>
          <FileUpload
            label={`Upload School Certificate (PDF) ${isReadmit ? '- If not on file' : '*'}`}
            accept=".pdf"
            maxSize={5}
            onFileSelect={handleCertificateSelect}
            error={!isReadmit && !certificateFile && !data.certificateUrl ? 'School certificate is required' : ''}
          />
          {data.certificateUrl && !certificateFile && (
            <p className="text-sm text-green-600 mt-2">
              ✓ Certificate previously uploaded
            </p>
          )}
        </div>
        
        <div>
          <FileUpload
            label={`Upload Academic Transcript (PDF) ${isReadmit ? '- If not on file' : '*'}`}
            accept=".pdf"
            maxSize={5}
            onFileSelect={handleTranscriptSelect}
            error={!isReadmit && !transcriptFile && !data.transcriptUrl ? 'Transcript is required' : ''}
          />
          {data.transcriptUrl && !transcriptFile && (
            <p className="text-sm text-green-600 mt-2">
              ✓ Transcript previously uploaded
            </p>
          )}
        </div>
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