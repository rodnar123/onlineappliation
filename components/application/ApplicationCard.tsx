import { Application } from '@prisma/client';
import { ApplicationStatus } from './ApplicationStatus';
import { formatDate } from '@/lib/utils';
import { Card } from '../ui/Card';

interface ApplicationCardProps {
  application: Application;
}

export function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-semibold">{application.id}</h3>
          <p className="text-sm text-gray-500">
            Submitted {application.submittedAt ? formatDate(application.submittedAt) : 'Not submitted'}
          </p>
        </div>
        <ApplicationStatus status={application.status} />
      </div>
      
      <dl className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-gray-500">Program</dt>
          <dd>{application.programType}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Faculty</dt>
          <dd>{application.faculty}</dd>
        </div>
      </dl>
      
      <div className="mt-4 flex justify-end">
        <a
          href={`/application/${application.id}`}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          View Details →
        </a>
      </div>
    </Card>
  );
}
