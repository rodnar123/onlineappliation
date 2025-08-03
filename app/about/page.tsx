export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">About PNG Unitech</h1>
      
      <div className="prose max-w-none">
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-4">
            Papua New Guinea University of Technology is committed to providing quality
            technical education and fostering innovation to meet the development needs
            of Papua New Guinea and the Pacific region.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3">Excellence in Education</h3>
            <p className="text-gray-600">
              We offer cutting-edge programs in Engineering, Science, Business, and
              Architecture, preparing students for leadership roles in their fields.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3">Research & Innovation</h3>
            <p className="text-gray-600">
              Our research centers focus on solving real-world problems relevant to
              Papua New Guinea's development and sustainability goals.
            </p>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Main Campus</h3>
              <p className="text-gray-600">
                Private Mail Bag<br />
                Lae, Morobe Province<br />
                Papua New Guinea
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Contact Information</h3>
              <p className="text-gray-600">
                Phone: +675 473 4200<br />
                Email: admissions@unitech.ac.pg<br />
                Website: www.unitech.ac.pg
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}