import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

import Card from '@/components/ui/Card';
import { prisma } from '@/lib/prisma';
import { authOptions } from '@/lib/auth';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.email) {
    redirect('/login');
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      applications: {
        orderBy: { createdAt: 'desc' },
        take: 5,
      },
    },
  });

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome, {user.name}!</h1>
        <p className="text-gray-600">Manage your applications and track their progress</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link 
              href="/application/new"
              className="block w-full bg-blue-600 text-white px-4 py-3 rounded-lg text-center hover:bg-blue-700 transition-colors"
            >
              Start New Application
            </Link>
            <Link 
              href="/applications"
              className="block w-full bg-gray-200 text-gray-800 px-4 py-3 rounded-lg text-center hover:bg-gray-300 transition-colors"
            >
              View All Applications
            </Link>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Application Stats</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Applications</span>
              <span className="font-semibold">{user.applications.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Submitted</span>
              <span className="font-semibold">
                {user.applications.filter(app => app.status === 'SUBMITTED').length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">In Progress</span>
              <span className="font-semibold">
                {user.applications.filter(app => app.status === 'DRAFT').length}
              </span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Applications</h2>
        {user.applications.length === 0 ? (
          <p className="text-gray-500">No applications yet. Start your first application!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Application #</th>
                  <th className="text-left py-2">Program</th>
                  <th className="text-left py-2">Status</th>
                  <th className="text-left py-2">Date</th>
                  <th className="text-left py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {user.applications.map((app) => (
                  <tr key={app.id} className="border-b">
                    <td className="py-3">{app.applicationNumber}</td>
                    <td className="py-3">{app.department}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-sm ${
                        app.status === 'SUBMITTED' ? 'bg-green-100 text-green-800' :
                        app.status === 'DRAFT' ? 'bg-yellow-100 text-yellow-800' :
                        app.status === 'ACCEPTED' ? 'bg-blue-100 text-blue-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="py-3">{new Date(app.createdAt).toLocaleDateString()}</td>
                    <td className="py-3">
                      <Link 
                        href={`/application/${app.id}`}
                        className="text-blue-600 hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}