import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { generateApplicationNumber } from '@/lib/utils';
import { ApplicationStatus } from '@prisma/client';

export async function POST(req: Request) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { applicationId } = await req.json();

    const application = await prisma.application.update({
      where: { id: applicationId },
      data: {
        status: 'SUBMITTED' as ApplicationStatus
      }
    });

    // Create a log entry for the application submission
    await prisma.application.create({
      data: {
        applicationId: applicationId,
        status: ApplicationStatus.SUBMITTED,
        comment: 'Application submitted by applicant'
      }
    });

    // Clear draft from localStorage on successful submission
    // This will be handled client-side

    return NextResponse.json(application);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}
