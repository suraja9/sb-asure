import { Link } from 'react-router-dom';

function AboutPreview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About Us</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We are a trusted financial consultancy firm dedicated to helping individuals and businesses make informed financial decisions. With years of experience and a commitment to transparency, we provide unbiased advice on insurance, loans, and investments.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Our team of certified advisors works with multiple insurers and banks to offer you the best options tailored to your unique needs.
            </p>
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="bg-gray-50 rounded-lg px-6 py-4 border border-gray-200">
                <div className="text-3xl font-bold text-blue-600 mb-1">10+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="bg-gray-50 rounded-lg px-6 py-4 border border-gray-200">
                <div className="text-3xl font-bold text-green-600 mb-1">50+</div>
                <div className="text-sm text-gray-600">Certifications</div>
              </div>
              <div className="bg-gray-50 rounded-lg px-6 py-4 border border-gray-200">
                <div className="text-3xl font-bold text-purple-600 mb-1">100+</div>
                <div className="text-sm text-gray-600">Partners</div>
              </div>
            </div>
            <Link to="/about" className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
              About Us →
            </Link>
          </div>
          <div className="bg-gray-50 rounded-lg p-12 border border-gray-200">
            <div className="text-center">
              <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-16 h-16 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Trusted Financial Partner</h3>
              <p className="text-gray-600">
                Your one-stop solution for all financial needs
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;

