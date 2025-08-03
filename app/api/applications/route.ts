// app/api/applications/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';

import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const referenceSchema = z.object({
  name: z.string(),
  position: z.string(),
  organization: z.string(),
  email: z.string().email(),
  phone: z.string(),
  relationship: z.string(),
  yearsKnown: z.number(),
});

const applicationSchema = z.object({
  // Personal Info
  firstName: z.string(),
  lastName: z.string(),
  dateOfBirth: z.string(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  phone: z.string(),
  nationalId: z.string().optional(),
  citizenship: z.string(),
  residentialAddress: z.string(),
  postalAddress: z.string().optional(),
  idPhotoUrl: z.string().optional(),
  
  // Next of Kin
  nextOfKinName: z.string(),
  nextOfKinRelationship: z.string(),
  nextOfKinPhone: z.string(),
  nextOfKinEmail: z.string().optional(),
  nextOfKinAddress: z.string(),
  
  // Academic
  previousSchool: z.string(),
  graduationYear: z.number(),
  gpa: z.number(),
  transcriptUrl: z.string(),
  certificateUrl: z.string(),
  
  // References
  references: z.array(referenceSchema),
  
  // Program
  faculty: z.string(),
  department: z.string(),
  programType: z.enum(['UNDERGRADUATE', 'POSTGRADUATE', 'DIPLOMA']),
  yearLevel: z.number(),
  semester: z.string(),
  
  declarationAccepted: z.boolean(),
});

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const body = await request.json();
    const validatedData = applicationSchema.parse(body);

    // Generate application number
    const year = new Date().getFullYear();
    const count = await prisma.application.count({
      where: {
        applicationNumber: {
          startsWith: `APP-${year}-`,
        },
      },
    });
    
    const applicationNumber = `APP-${year}-${String(count + 1).padStart(5, '0')}`;

    // Extract references for separate creation
    const { references, ...applicationData } = validatedData;

    // Create application with references
    const application = await prisma.application.create({
      data: {
        ...applicationData,
        applicationNumber,
        userId: user.id,
        status: 'SUBMITTED',
        submittedAt: new Date(),
        dateOfBirth: new Date(applicationData.dateOfBirth),
        references: {
          create: references,
        },
      },
      include: {
        references: true,
      },
    });

    return NextResponse.json(application);
  } catch (error) {
    console.error('Error creating application:', error);
    return NextResponse.json(
      { error: 'Failed to create application' },
      { status: 500 }
    );
  }
}