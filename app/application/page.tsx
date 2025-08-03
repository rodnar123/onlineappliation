import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

import Card from '@/components/ui/Card';
import { prisma } from '@/lib/prisma';

export default async function ApplicationsPage() {
  const session = await getServerSession();
  
  if (!session?.user?.email) {
    redirect('/login');
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      applications: {
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Applications</h1>

      {user.applications.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-gray-500 mb-4">You haven't submitted any applications yet.</p>
          <Link 
            href="/application/new"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start New Application
          </Link>
        </Card>
      ) : (
        <div className="grid gap-4">
          {user.applications.map((app) => (
            <Card key={app.id} className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    {app.faculty} - {app.department}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Application #{app.applicationNumber} • {app.programType}
                  </p>
                  <p className="text-gray-500 text-sm mt-2">
                    Submitted: {new Date(app.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-3 py-1 rounded text-sm font-medium mb-2 ${
                    app.status === 'SUBMITTED' ? 'bg-green-100 text-green-800' :
                    app.status === 'DRAFT' ? 'bg-yellow-100 text-yellow-800' :
                    app.status === 'ACCEPTED' ? 'bg-blue-100 text-blue-800' :
                    app.status === 'UNDER_REVIEW' ? 'bg-purple-100 text-purple-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {app.status.replace('_', ' ')}
                  </span>
                  <div>
                    <Link 
                      href={`/application/${app.id}`}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}