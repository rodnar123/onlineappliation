import { getServerSession } from 'next-auth';
import { redirect, notFound } from 'next/navigation';

import Card from '@/components/ui/Card';
import { prisma } from '@/lib/prisma';

export default async function ApplicationDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await getServerSession();
  
  if (!session?.user?.email) {
    redirect('/login');
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    redirect('/login');
  }

  const application = await prisma.application.findFirst({
    where: {
      id: params.id,
      userId: user.id,
    },
  });

  if (!application) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Application Details</h1>
        <p className="text-gray-600">Application Number: {application.applicationNumber}</p>
      </div>

      <Card className="p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Application Status</h2>
          <span className={`px-3 py-1 rounded text-sm font-medium ${
            application.status === 'SUBMITTED' ? 'bg-green-100 text-green-800' :
            application.status === 'DRAFT' ? 'bg-yellow-100 text-yellow-800' :
            application.status === 'ACCEPTED' ? 'bg-blue-100 text-blue-800' :
            application.status === 'UNDER_REVIEW' ? 'bg-purple-100 text-purple-800' :
            'bg-red-100 text-red-800'
          }`}>
            {application.status.replace('_', ' ')}
          </span>
        </div>
        
        {application.submittedAt && (
          <p className="text-gray-600">
            Submitted on: {new Date(application.submittedAt).toLocaleDateString()}
          </p>
        )}
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
          <dl className="space-y-2">
            <div>
              <dt className="text-gray-600">Name</dt>
              <dd className="font-medium">{application.firstName} {application.lastName}</dd>
            </div>
            <div>
              <dt className="text-gray-600">Date of Birth</dt>
              <dd className="font-medium">{new Date(application.dateOfBirth).toLocaleDateString()}</dd>
            </div>
            <div>
              <dt className="text-gray-600">Gender</dt>
              <dd className="font-medium">{application.gender}</dd>
            </div>
            <div>
              <dt className="text-gray-600">Phone</dt>
              <dd className="font-medium">{application.phone}</dd>
            </div>
            <div>
              <dt className="text-gray-600">Citizenship</dt>
              <dd className="font-medium">{application.citizenship}</dd>
            </div>
            {application.nationalId && (
              <div>
                <dt className="text-gray-600">National ID</dt>
                <dd className="font-medium">{application.nationalId}</dd>
              </div>
            )}
          </dl>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Academic Information</h2>
          <dl className="space-y-2">
            <div>
              <dt className="text-gray-600">Previous School</dt>
              <dd className="font-medium">{application.previousSchool}</dd>
            </div>
            <div>
              <dt className="text-gray-600">Graduation Year</dt>
              <dd className="font-medium">{application.graduationYear}</dd>
            </div>
            <div>
              <dt className="text-gray-600">GPA</dt>
              <dd className="font-medium">{application.gpa.toFixed(2)}</dd>
            </div>
            {application.transcriptUrl && (
              <div>
                <dt className="text-gray-600">Transcript</dt>
                <dd>
                  <a 
                    href={application.transcriptUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    View Transcript
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Program Selection</h2>
          <dl className="space-y-2">
            <div>
              <dt className="text-gray-600">Faculty</dt>
              <dd className="font-medium">{application.faculty}</dd>
            </div>
            <div>
              <dt className="text-gray-600">Department</dt>
              <dd className="font-medium">{application.department}</dd>
            </div>
            <div>
              <dt className="text-gray-600">Program Type</dt>
              <dd className="font-medium">{application.programType}</dd>
            </div>
            <div>
              <dt className="text-gray-600">Year Level</dt>
              <dd className="font-medium">Year {application.yearLevel}</dd>
            </div>
            <div>
              <dt className="text-gray-600">Semester</dt>
              <dd className="font-medium">{application.semester}</dd>
            </div>
          </dl>
        </Card>
      </div>
    </div>
  );
}