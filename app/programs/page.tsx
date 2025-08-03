import Card from '@/components/ui/Card';
import { PROGRAMS } from '@/lib/constants';

export default function ProgramsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Academic Programs</h1>
      
      <div className="grid gap-8">
        {Object.entries(PROGRAMS).map(([faculty, departments]) => (
          <Card key={faculty} className="p-6">
            <h2 className="text-2xl font-semibold mb-4 text-blue-600">{faculty}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {departments.map((dept) => (
                <div key={dept} className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-medium">{dept}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Undergraduate & Postgraduate Programs Available
                  </p>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}