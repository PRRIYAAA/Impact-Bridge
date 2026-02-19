import { useState } from 'react';
import { useParams, Link } from 'react-router';
import {
    ArrowLeft,
    MapPin,
    Target,
    Leaf,
    Users,
    TrendingUp,
    DollarSign,
    Share2,
    Bookmark,
    Zap,
    CheckCircle2,
    AlertCircle,
    ArrowRight
} from 'lucide-react';
import { ExpressInterestModal } from '../../components/institution/ExpressInterestModal';

export function InnovationProfilePage() {
    const { id } = useParams();
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Mock Data (In a real app, fetch based on ID)
    const innovation = {
        id: id,
        title: 'Solar-Powered Cold Storage',
        organization: 'EcoChill Solutions',
        sector: 'Agriculture',
        location: 'Karnataka',
        stage: 'Pilot',
        matchScore: 98,
        summary: 'Off-grid cold storage solution for smallholder farmers to reduce post-harvest losses by up to 40%. Uses thermal energy storage for 24/7 cooling without batteries.',
        problem: 'Smallholder farmers in rural Karnataka lose 30-40% of produce due to lack of cold chain infrastructure. Grid electricity is unreliable and diesel generators are expensive and polluting.',
        solution: 'Our patented thermal energy storage technology uses phase-change materials to store cold energy during sunny hours. The system maintains temperatures between 2-8°C for up to 30 hours without power. Pay-as-you-go model makes it accessible.',
        impact: 'Implemented in 5 villages. Helped 200+ farmers increase income by 25%. Saved 50 tons of produce from spoilage in 6 months.',
        scalability: 'Modular design allows sizing from 2MT to 20MT. Manufacturing partnership secured for rapid scaling. Seeking partners for pan-India expansion.',
        funding: 'INR 25 Lakhs required for manufacturing setup and pilot expansion to 20 more villages.',
        images: [
            'https://images.unsplash.com/photo-1622019446487-19ce74338d7b?q=80&w=2070&auto=format&fit=crop', // Cold Storage
            'https://images.unsplash.com/photo-1595825359736-613d9021d746?q=80&w=2086&auto=format&fit=crop'  // Farmers using it
        ]
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

            {/* Back Navigation */}
            <Link to="/institution/innovations" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Discovery
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column - Main Content */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Header Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="relative h-64 w-full">
                            <img
                                src={innovation.images[0]}
                                alt={innovation.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-4 right-4 flex gap-2">
                                <button className="p-2 bg-white/90 backdrop-blur rounded-full text-gray-600 hover:text-blue-600 shadow-sm transition-colors">
                                    <Share2 className="w-5 h-5" />
                                </button>
                                <button className="p-2 bg-white/90 backdrop-blur rounded-full text-gray-600 hover:text-blue-600 shadow-sm transition-colors">
                                    <Bookmark className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="absolute bottom-4 left-4 flex gap-2">
                                <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-lg text-xs font-bold text-gray-800 flex items-center gap-1 shadow-sm">
                                    <MapPin className="w-3 h-3 text-blue-600" /> {innovation.location}
                                </span>
                                <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-lg text-xs font-bold text-gray-800 flex items-center gap-1 shadow-sm">
                                    <Target className="w-3 h-3 text-blue-600" /> {innovation.stage}
                                </span>
                            </div>
                        </div>

                        <div className="p-8">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{innovation.title}</h1>
                                    <p className="text-lg text-gray-600 font-medium">{innovation.organization}</p>
                                </div>
                                <div className="flex flex-col items-end">
                                    <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-xl border border-blue-100 mb-2">
                                        <Zap className="w-5 h-5 fill-current" />
                                        <span className="font-bold text-lg">{innovation.matchScore}% Match</span>
                                    </div>
                                    <span className="text-xs text-gray-400">AI Compatibility Score</span>
                                </div>
                            </div>

                            <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 mb-8 flex gap-4 items-start">
                                <div className="bg-blue-100 p-2 rounded-lg flex-shrink-0">
                                    <TrendingUp className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm mb-1">Why this matches you</h4>
                                    <p className="text-sm text-gray-600">
                                        This innovation aligns with your focus on <span className="font-semibold text-blue-700">Agriculture</span> in <span className="font-semibold text-blue-700">Karnataka</span> and targets specific impact metrics regarding <span className="font-semibold text-blue-700">Farmer Income</span>.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <section>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <AlertCircle className="w-5 h-5 text-gray-400" /> Problem
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed text-lg">{innovation.problem}</p>
                                </section>

                                <section>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-green-500" /> Solution Mechanism
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed text-lg">{innovation.solution}</p>
                                </section>
                            </div>
                        </div>
                    </div>

                    {/* Evidence & Impact */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Impact & Scalability</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                    <Users className="w-5 h-5 text-purple-500" /> Community Impact
                                </h4>
                                <p className="text-gray-600 text-sm leading-relaxed">{innovation.impact}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-emerald-500" /> Scalability Potential
                                </h4>
                                <p className="text-gray-600 text-sm leading-relaxed">{innovation.scalability}</p>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                <DollarSign className="w-5 h-5 text-amber-500" /> Funding Requirement
                            </h4>
                            <p className="text-gray-600 text-sm leading-relaxed bg-amber-50 p-4 rounded-lg border border-amber-100">
                                {innovation.funding}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Column - Actions */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-8">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Take Action</h3>

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 mb-3 flex items-center justify-center gap-2"
                        >
                            Express Interest
                            <ArrowRight className="w-5 h-5" />
                        </button>
                        <div className="text-center mb-6">
                            <span className="text-xs text-gray-500">Initiates a secure connection request</span>
                        </div>

                        <div className="space-y-3">
                            <button className="w-full py-3 bg-white border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                                <Leaf className="w-4 h-4" />
                                Download Pitch Deck
                            </button>
                            <button className="w-full py-3 bg-white border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                                Mark as High Priority
                            </button>
                        </div>

                        <hr className="my-6 border-gray-100" />

                        <h4 className="font-semibold text-gray-900 mb-3 text-sm">Verification Status</h4>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Identity Verified</span>
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">IP Validated</span>
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Site Visit Conducted</span>
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ExpressInterestModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                innovationTitle={innovation.title}
            />
        </div>
    );
}
