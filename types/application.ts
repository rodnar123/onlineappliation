// types/application.ts
export interface ApplicationFormData {
  // Application Type
  applicationType: 'NEW' | 'READMIT';
  
  // Readmit Information (if applicable)
  previousStudentId?: string;
  lastProgramme?: string;
  lastYearAttended?: number;
  reasonForLeaving?: string;
  
  // Personal Info
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  phone: string;
  email: string;
  nationalId?: string;
  citizenship: string;
  residentialAddress: string;
  postalAddress?: string;
  idPhotoUrl?: string;
  
  // Next of Kin
  nextOfKinName: string;
  nextOfKinRelationship: string;
  nextOfKinPhone: string;
  nextOfKinEmail?: string;
  nextOfKinAddress: string;
  
  // Academic History
  previousSchool: string;
  graduationYear: number;
  gpa: number;
  transcriptUrl?: string;
  certificateUrl?: string;
  
  // Background Check
  hasDisciplinaryIssues: boolean;
  disciplinaryDetails?: string;
  hasPoliceRecord: boolean;
  policeRecordDetails?: string;
  policeReportUrl?: string;
  
  // References
  references: ReferenceData[];
  
  // Program Selection
  faculty: string;
  department: string;
  programType: 'UNDERGRADUATE' | 'POSTGRADUATE' | 'DIPLOMA';
  yearLevel: number;
  semester: string;
  
  // Declaration
  declarationAccepted: boolean;
}

export interface ReferenceData {
  name: string;
  position: string;
  organization: string;
  email: string;
  phone: string;
  relationship: string;
  yearsKnown: number;
}