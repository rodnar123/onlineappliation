import { Application, ApplicationStatus, Gender, ProgramType, DocumentType } from "@prisma/client";

export interface ApplicationFormData {
  personalInfo: {
    firstName: string;
    lastName: string;
    dateOfBirth: Date;
    gender: Gender;
    phone: string;
    nationalId?: string;
    citizenship: string;
  };
  academicHistory: {
    previousSchool: string;
    graduationYear: number;
    gpa: number;
    transcriptUrl?: string;
  };
  programSelection: {
    faculty: string;
    department: string;
    programType: ProgramType;
    yearLevel: number;
    semester: string;
  };
  declaration: {
    accepted: boolean;
  };
}

export interface FileUpload {
  id: string;
  type: DocumentType;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
}

export type ApplicationWithRelations = Application & {
  documents: FileUpload[];
};
