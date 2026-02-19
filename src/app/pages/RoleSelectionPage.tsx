import { Building2, Lightbulb, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

export function RoleSelectionPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
            {/* Navigation Bar */}
            <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <Link to="/" className="flex items-center">
                            <ArrowLeft className="w-5 h-5 mr-2 text-gray-600" />
                            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                Impact Bridge
                            </span>
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="flex-1 flex items-center justify-center p-4">
                <div className="max-w-4xl w-full">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Role</h1>
                        <p className="text-xl text-gray-600">Select how you want to interact with the platform</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Innovator Card */}
                        <Link
                            to="/submit-innovation"
                            className="group bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 text-green-600 group-hover:scale-110 transition-transform">
                                <Lightbulb className="w-8 h-8" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">I am an Innovator</h2>
                            <p className="text-gray-600 mb-6">
                                Submit your grassroots innovation for verification, standardization, and funding opportunities.
                            </p>
                            <div className="flex items-center text-green-600 font-semibold group-hover:gap-2 transition-all">
                                Submit Innovation <ArrowRight className="w-5 h-5 ml-1" />
                            </div>
                        </Link>

                        {/* Institution Card */}
                        <Link
                            to="/institution/login"
                            className="group bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-transform">
                                <Building2 className="w-8 h-8" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">I am an Institution</h2>
                            <p className="text-gray-600 mb-6">
                                Discover verified innovations, manage impact investments, and track deployment analytics.
                            </p>
                            <div className="flex items-center text-blue-600 font-semibold group-hover:gap-2 transition-all">
                                Login to Dashboard <ArrowRight className="w-5 h-5 ml-1" />
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
