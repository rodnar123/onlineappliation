// components/application/ReviewDeclaration.tsx
"use client"

import { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { ApplicationFormData } from '@/types/application';

interface ReviewDeclarationProps {
  data: ApplicationFormData;
  onPrevious: () => void;
  onSubmit: (data: ApplicationFormData) => void;
}

export default function ReviewDeclaration({
  data,
  onPrevious,
  onSubmit,
}: ReviewDeclarationProps) {
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!declarationAccepted) {
      alert('Please accept the declaration to continue');
      return;
    }

    setIsSubmitting(true);
    await onSubmit({ ...data, declarationAccepted });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Review & Declaration</h2>
      
      {/* Personal Information */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
        <dl className="grid md:grid-cols-2 gap-4">
          <div>
            <dt className="text-gray-600 text-sm">Name</dt>
            <dd className="font-medium">{data.firstName} {data.lastName}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Date of Birth</dt>
            <dd className="font-medium">{new Date(data.dateOfBirth).toLocaleDateString()}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Gender</dt>
            <dd className="font-medium">{data.gender}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Phone</dt>
            <dd className="font-medium">{data.phone}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Email</dt>
            <dd className="font-medium">{data.email}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Citizenship</dt>
            <dd className="font-medium">{data.citizenship}</dd>
          </div>
          <div className="md:col-span-2">
            <dt className="text-gray-600 text-sm">Residential Address</dt>
            <dd className="font-medium">{data.residentialAddress}</dd>
          </div>
        </dl>
      </Card>
      
      {/* Next of Kin */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Next of Kin</h3>
        <dl className="grid md:grid-cols-2 gap-4">
          <div>
            <dt className="text-gray-600 text-sm">Name</dt>
            <dd className="font-medium">{data.nextOfKinName}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Relationship</dt>
            <dd className="font-medium">{data.nextOfKinRelationship}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Phone</dt>
            <dd className="font-medium">{data.nextOfKinPhone}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Email</dt>
            <dd className="font-medium">{data.nextOfKinEmail || 'Not provided'}</dd>
          </div>
          <div className="md:col-span-2">
            <dt className="text-gray-600 text-sm">Address</dt>
            <dd className="font-medium">{data.nextOfKinAddress}</dd>
          </div>
        </dl>
      </Card>
      
      {/* Academic History */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Academic History</h3>
        <dl className="grid md:grid-cols-2 gap-4">
          <div>
            <dt className="text-gray-600 text-sm">Previous School</dt>
            <dd className="font-medium">{data.previousSchool}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Graduation Year</dt>
            <dd className="font-medium">{data.graduationYear}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">GPA</dt>
            <dd className="font-medium">{data.gpa.toFixed(2)}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Documents</dt>
            <dd className="font-medium">Certificate & Transcript uploaded ✓</dd>
          </div>
        </dl>
      </Card>
      
      {/* References */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">References</h3>
        {data.references.map((ref, index) => (
          <div key={index} className="mb-4 pb-4 border-b last:border-b-0">
            <h4 className="font-medium mb-2">Reference {index + 1}</h4>
            <dl className="grid md:grid-cols-2 gap-2 text-sm">
              <div>
                <dt className="text-gray-600">Name</dt>
                <dd>{ref.name}</dd>
              </div>
              <div>
                <dt className="text-gray-600">Position</dt>
                <dd>{ref.position} at {ref.organization}</dd>
              </div>
              <div>
                <dt className="text-gray-600">Contact</dt>
                <dd>{ref.phone}</dd>
              </div>
              <div>
                <dt className="text-gray-600">Email</dt>
                <dd>{ref.email}</dd>
              </div>
            </dl>
          </div>
        ))}
      </Card>
      
      {/* Program Selection */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Program Selection</h3>
        <dl className="grid md:grid-cols-2 gap-4">
          <div>
            <dt className="text-gray-600 text-sm">Faculty</dt>
            <dd className="font-medium">{data.faculty}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Department</dt>
            <dd className="font-medium">{data.department}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Program Type</dt>
            <dd className="font-medium">{data.programType}</dd>
          </div>
          <div>
            <dt className="text-gray-600 text-sm">Entry Level</dt>
            <dd className="font-medium">Year {data.yearLevel}, {data.semester}</dd>
          </div>
        </dl>
      </Card>
      
      {/* Declaration */}
      <Card className="p-6 bg-yellow-50 border-yellow-200">
        <h3 className="text-lg font-semibold mb-4">Declaration</h3>
        <div className="mb-4">
          <p className="text-sm text-gray-700 mb-4">
            I hereby declare that:
          </p>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-2">
            <li>All information provided in this application is true and correct to the best of my knowledge</li>
            <li>I understand that any false information may lead to the rejection of my application or cancellation of enrollment</li>
            <li>I have uploaded genuine documents and understand they will be verified</li>
            <li>I authorize PNG Unitech to contact my references for verification</li>
            <li>I agree to abide by all university rules and regulations if admitted</li>
          </ul>
        </div>
        <label className="flex items-start">
          <input
            type="checkbox"
            checked={declarationAccepted}
            onChange={(e) => setDeclarationAccepted(e.target.checked)}
            className="mt-1 mr-2"
          />
          <span className="text-sm font-medium">
            I have read, understood, and accept all the terms and conditions stated above.
          </span>
        </label>
      </Card>
      
      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onPrevious}>
          Previous
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={!declarationAccepted || isSubmitting}
          className="bg-green-600 hover:bg-green-700"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Application'}
        </Button>
      </div>
    </div>
  );
}