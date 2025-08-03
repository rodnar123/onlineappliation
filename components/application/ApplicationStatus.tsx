import { ApplicationStatus as Status } from '@prisma/client';

const statusStyles: Record<string, string> = {
  DRAFT: 'bg-gray-100 text-gray-800',
  SUBMITTED: 'bg-blue-100 text-blue-800',
  UNDER_REVIEW: 'bg-yellow-100 text-yellow-800',
  ACCEPTED: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
};

interface StatusProps {
  status: Status;
}

export function ApplicationStatus({ status }: StatusProps) {
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[status] ?? 'bg-gray-200 text-gray-600'}`}>
      {status.replace('_', ' ')}
    </span>
  );
}
