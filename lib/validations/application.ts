import * as z from "zod";

export const personalInfoSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  dateOfBirth: z.date().refine(date => {
    const age = new Date().getFullYear() - date.getFullYear();
    return age >= 16;
  }, "Must be at least 16 years old"),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  phone: z.string().regex(/^\+675\d{8}$/, "Must be a valid PNG phone number"),
  nationalId: z.string().optional(),
  citizenship: z.string().default("Papua New Guinea"),
});

export const academicHistorySchema = z.object({
  previousSchool: z.string().min(2, "School name required"),
  graduationYear: z.number().min(2000).max(new Date().getFullYear()),
  gpa: z.number().min(0).max(4.0),
  transcriptUrl: z.string().optional(),
});

export const programSelectionSchema = z.object({
  faculty: z.string(),
  department: z.string(),
  programType: z.enum(["UNDERGRADUATE", "POSTGRADUATE", "DIPLOMA"]),
  yearLevel: z.number().min(1).max(4),
  semester: z.enum(["Semester 1", "Semester 2"]),
});

export const declarationSchema = z.object({
  accepted: z.boolean().refine(val => val === true, "Must accept the declaration"),
});

export const applicationFormSchema = z.object({
  personalInfo: personalInfoSchema,
  academicHistory: academicHistorySchema,
  programSelection: programSelectionSchema,
  declaration: declarationSchema,
});
