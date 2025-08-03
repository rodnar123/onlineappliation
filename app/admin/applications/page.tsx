'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';

export default function AdminApplications() {
  const { data: session } = useSession();
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  async function fetchApplications() {
    const res = await fetch('/api/admin/applications');
    const data = await res.json();
    setApplications(data);
  }

  async function updateStatus(id: string, status: string, comments: string) {
    await fetch('/api/admin/applications', {
      method: 'PATCH',
      body: JSON.stringify({ id, status, comments }),
      headers: { 'Content-Type': 'application/json' },
    });
    fetchApplications();
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Application Management</h1>
      <div className="grid gap-4">
        {applications.map((app: any) => (
          <div key={app.id} className="border p-4 rounded">
            <h2>{app.user.name} - {app.program.name}</h2>
            <p>Status: {app.status}</p>
            <textarea
              placeholder="Admin comments"
              defaultValue={app.adminComments}
              className="w-full mt-2"
              onChange={(e) => updateStatus(app.id, app.status, e.target.value)}
            />
            <div className="flex gap-2 mt-2">
              {['PENDING', 'REVIEWING', 'ACCEPTED', 'REJECTED'].map((status) => (
                <button
                  key={status}
                  onClick={() => updateStatus(app.id, status, app.adminComments)}
                  className={`px-2 py-1 rounded ${
                    app.status === status ? 'bg-blue-500 text-white' : 'bg-gray-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
