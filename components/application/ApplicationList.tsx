
import { Application } from '@prisma/client';
import { ApplicationCard } from './ApplicationCard';

interface ApplicationListProps {
  applications: Application[];
}

export function ApplicationList({ applications }: ApplicationListProps) {
  if (applications.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No applications found</p>
        <a href="/application/new" className="text-blue-600 hover:underline mt-2 inline-block">
          Start New Application
        </a>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {applications.map(application => (
        <ApplicationCard 
          key={application.id}
          application={application}
        />
      ))}
    </div>
  );
}
