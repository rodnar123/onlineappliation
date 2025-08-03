// app/page.tsx
import Link from 'next/link';
import { getServerSession } from 'next-auth';

export default async function Home() {
  const session = await getServerSession();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Welcome to PNG Unitech Online Admissions
          </h1>
          <p className="text-xl mb-8">
            Your gateway to quality technical education in Papua New Guinea
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href={session ? "/dashboard" : "/login"}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
            >
              Apply Now
            </Link>
            <Link 
              href="/programs"
              className="border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-block"
            >
              View Programs
            </Link>
          </div>
        </div>
      </div>

      {/* Application Types */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Choose Your Path</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-center mb-3">New Students</h3>
              <p className="text-gray-600 text-center mb-4">
                First-time applicants and transfer students
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>✓ Complete online application</li>
                <li>✓ Submit academic documents</li>
                <li>✓ Provide references</li>
                <li>✓ Track application status</li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Returning Students</h3>
              <p className="text-gray-600 text-center mb-4">
                Previous PNG Unitech students seeking readmission
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>✓ Simplified readmission process</li>
                <li>✓ Use previous student ID</li>
                <li>✓ Update your information</li>
                <li>✓ Continue your education</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Application Process</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
              1
            </div>
            <h3 className="font-semibold mb-2">Create Account</h3>
            <p className="text-gray-600 text-sm">Sign in with your Google account</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
              2
            </div>
            <h3 className="font-semibold mb-2">Choose Type</h3>
            <p className="text-gray-600 text-sm">Select new application or readmission</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
              3
            </div>
            <h3 className="font-semibold mb-2">Complete Form</h3>
            <p className="text-gray-600 text-sm">Fill all required information</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
              4
            </div>
            <h3 className="font-semibold mb-2">Submit & Track</h3>
            <p className="text-gray-600 text-sm">Monitor your application status</p>
          </div>
        </div>
      </div>

      {/* Important Information */}
      <div className="bg-blue-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Important Application Information</h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Documents Required</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• ID Photo</li>
                  <li>• Academic Transcripts</li>
                  <li>• School Certificate</li>
                  <li>• Police Clearance</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Processing Time</h4>
                <p className="text-sm text-gray-600">
                  Applications are typically processed within 2-4 weeks after submission.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Need Help?</h4>
                <p className="text-sm text-gray-600">
                  Contact admissions@unitech.ac.pg or call +675 473 4200
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}