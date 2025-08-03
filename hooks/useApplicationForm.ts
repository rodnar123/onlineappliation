import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { applicationFormSchema } from '@/lib/validations/application';
import type { ApplicationFormData } from '@/types';

export function useApplicationForm(applicationId?: string) {
  const [isLoading, setIsLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const methods = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationFormSchema),
    mode: 'onChange'
  });

  useEffect(() => {
    if (applicationId) {
      loadSavedApplication(applicationId);
    } else {
      loadDraftFromStorage();
    }
  }, [applicationId]);

  const loadSavedApplication = async (id: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/applications/${id}`);
      const data = await response.json();
      methods.reset(data);
    } catch (error) {
      console.error('Failed to load application:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadDraftFromStorage = () => {
    const saved = localStorage.getItem('applicationDraft');
    if (saved) {
      methods.reset(JSON.parse(saved));
    }
  };

  const saveDraft = (data: ApplicationFormData) => {
    localStorage.setItem('applicationDraft', JSON.stringify(data));
  };

  return {
    ...methods,
    isLoading,
    activeStep,
    setActiveStep,
    saveDraft
  };
}
