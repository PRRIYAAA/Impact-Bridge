import { useLocation, Link } from 'react-router';
import { CheckCircle, ArrowRight } from 'lucide-react';

export function ThankYouPage() {
  const location = useLocation();
  const state = location.state as { innovationTitle?: string; email?: string } | null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center px-4 py-20">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-white" />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
          Submission Successful!
        </h1>

        <div className="bg-blue-50 rounded-xl p-6 mb-8">
          <p className="text-lg font-semibold text-blue-900 mb-2">
            Your innovation has entered Stage 1: Verification
          </p>
          {state?.innovationTitle && (
            <p className="text-gray-700 mb-2">
              <span className="font-semibold">Innovation:</span> {state.innovationTitle}
            </p>
          )}
          {state?.email && (
            <p className="text-gray-700">
              <span className="font-semibold">Confirmation sent to:</span> {state.email}
            </p>
          )}
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-6 mb-8 text-left">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">What happens next?</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-sm">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Verification Review</p>
                <p className="text-gray-600 text-sm">Our team will review your submitted evidence within 3-5 business days</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-sm">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Documentation Processing</p>
                <p className="text-gray-600 text-sm">AI will convert your submission into standardized institutional format</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-sm">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Partner Matching</p>
                <p className="text-gray-600 text-sm">You'll receive notifications about relevant institutional partners</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 font-semibold"
          >
            Back to Home
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/how-it-works"
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2 font-semibold"
          >
            Learn More
          </Link>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Questions? Contact us at{' '}
            <a href="mailto:contact@impactbridge.org" className="text-blue-600 hover:underline">
              contact@impactbridge.org
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
