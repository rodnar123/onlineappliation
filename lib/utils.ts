import { Application } from "@prisma/client";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateApplicationNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
  return `APP-${year}-${random}`;
}

export function formatPhoneNumber(phone: string): string {
  if (!phone.startsWith('+675')) {
    return `+675${phone.replace(/\D/g, '')}`;
  }
  return phone;
}

export function calculateAge(dateOfBirth: Date): number {
  const today = new Date();
  let age = today.getFullYear() - dateOfBirth.getFullYear();
  const monthDiff = today.getMonth() - dateOfBirth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dateOfBirth.getDate())) {
    age--;
  }
  
  return age;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-PG', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(date));
}

type PersonalInfo = {
  firstName?: string;
  lastName?: string;
  declarationAccepted?: boolean;
};

type AcademicInfo = {
  previousSchool?: string;
  gpa?: number;
  faculty?: string;
  department?: string;
  transcriptUrl?: string;
};

export function getApplicationProgress(application: Application): number {
  let progress = 0;
  const totalSteps = 4;

  const personalInfo = application.personalInfo as PersonalInfo;
  const academicInfo = application.academicInfo as AcademicInfo;

  if (personalInfo.firstName && personalInfo.lastName) progress++;
  if (academicInfo.previousSchool && academicInfo.gpa) progress++;
  if (academicInfo.faculty && academicInfo.department) progress++;
  if (personalInfo.declarationAccepted) progress++;

  return Math.round((progress / totalSteps) * 100);
}

export function isApplicationComplete(application: Application): boolean {
  const personalInfo = application.personalInfo as PersonalInfo;
  const academicInfo = application.academicInfo as AcademicInfo;

  return !!personalInfo.declarationAccepted &&
         !!academicInfo.transcriptUrl &&
         getApplicationProgress(application) === 100;
}
