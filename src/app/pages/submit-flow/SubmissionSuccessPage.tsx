import { Link, useLocation } from 'react-router';
import { CheckCircle, Sparkles, ArrowRight, Home, Eye } from 'lucide-react';

export function SubmissionSuccessPage() {
  const location = useLocation();
  const { userData, stage1Data, matchedInstitutions } = location.state || {};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Celebration Header */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative inline-block mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
              <CheckCircle className="w-14 h-14 text-white" />
            </div>
            <div className="absolute -top-2 -right-2">
              <Sparkles className="w-10 h-10 text-yellow-500 animate-pulse" />
            </div>
            <div className="absolute -bottom-2 -left-2">
              <Sparkles className="w-8 h-8 text-blue-500 animate-pulse" />
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Submission Successful!
          </h1>

          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-8">
            <div className="bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-600 p-6 rounded-lg mb-8">
              <p className="text-lg font-semibold text-gray-900 mb-2">
                🎉 Your innovation has successfully completed the Impact Bridge pipeline
              </p>
              <p className="text-gray-700">
                and is now <strong>visible to aligned institutional partners</strong>
              </p>
            </div>

            {/* Innovation Summary */}
            {stage1Data && (
              <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
                <h2 className="text-xl font-semibold mb-4 text-gray-900">Innovation Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Innovation Title:</span>
                    <span className="font-semibold text-gray-900">{stage1Data.innovationTitle}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Sector:</span>
                    <span className="font-semibold text-gray-900">{stage1Data.sector}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Stage:</span>
                    <span className="font-semibold text-gray-900">{stage1Data.innovationStage}</span>
                  </div>
                  {userData && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-gray-600">Location:</span>
                      <span className="font-semibold text-gray-900">{userData.location}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Matched Partners:</span>
                    <span className="font-semibold text-green-600">{matchedInstitutions || 3} institutions</span>
                  </div>
                </div>
              </div>
            )}

            {/* Journey Complete */}
            <div className="bg-gradient-to-br from-blue-600 to-green-600 rounded-xl p-8 text-white mb-8">
              <h3 className="text-2xl font-bold mb-4">Your Innovation Journey</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { label: 'Registration', icon: '✓' },
                  { label: 'Verification', icon: '✓' },
                  { label: 'Submission', icon: '✓' },
                  { label: 'AI Standardization', icon: '✓' },
                  { label: 'Matching', icon: '✓' },
                ].map((stage, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-2xl">{stage.icon}</span>
                    </div>
                    <p className="text-sm text-blue-100">{stage.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* What's Next */}
            <div className="text-left bg-blue-50 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Eye className="w-6 h-6 text-blue-600" />
                What Happens Next?
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-sm">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Institutional Review</p>
                    <p className="text-sm text-gray-600">
                      Matched partners will review your standardized documentation within 5-7 business days
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-sm">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Partnership Opportunities</p>
                    <p className="text-sm text-gray-600">
                      You'll receive email notifications about interested partners and collaboration requests
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-sm">
                    3
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Direct Engagement</p>
                    <p className="text-sm text-gray-600">
                      Connect directly with institutions for funding, pilot programs, or scale-up support
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Confirmation */}
            {userData && (
              <div className="bg-gray-50 rounded-lg p-4 mb-8">
                <p className="text-sm text-gray-700">
                  <strong>Confirmation sent to:</strong> {userData.email}
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  <strong>Contact:</strong> {userData.phone}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/"
                className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 font-semibold"
              >
                <Home className="w-5 h-5" />
                Back to Home
              </Link>
              <Link
                to="/institutional-partners"
                className="flex-1 px-6 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-xl hover:border-blue-600 hover:text-blue-600 transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2 font-semibold"
              >
                View Partners
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Support Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-3">Need Assistance?</h3>
            <p className="text-gray-600 mb-4">
              Our team is here to support your innovation journey
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
              <a
                href="mailto:contact@impactbridge.org"
                className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
              >
                contact@impactbridge.org
              </a>
              <span className="hidden sm:inline text-gray-400">|</span>
              <a
                href="tel:+918000123456"
                className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
              >
                +91 8000 1234 56
              </a>
            </div>
          </div>

          {/* SDG Badge */}
          <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">17.6</span>
            </div>
            <span className="text-sm text-gray-700">Supporting SDG 17.6 – Knowledge Sharing & Technology Cooperation</span>
          </div>
        </div>
      </section>
    </div>
  );
}
