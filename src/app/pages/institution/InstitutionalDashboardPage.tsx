import { useState } from 'react';
import {
    CheckCircle,
    Sprout,
    Stethoscope,
    Zap,
    Filter,
    MapPin,
    SlidersHorizontal,
    ArrowRight
} from 'lucide-react';
import { Link } from 'react-router';

export function InstitutionalDashboardPage() {
    const [sectorFilter, setSectorFilter] = useState('All');
    const [locationFilter, setLocationFilter] = useState('All');

    const stats = [
        { label: 'Total Verified Innovations', value: '142', icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Healthcare Innovations', value: '68', icon: Stethoscope, color: 'text-rose-600', bg: 'bg-rose-50' },
        { label: 'Agriculture Innovations', value: '54', icon: Sprout, color: 'text-green-600', bg: 'bg-green-50' },
        { label: 'Innovations Maching Criteria', value: '12', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50' },
    ];

    const recentMatches = [
        { id: 101, title: 'Solar-Powered Cold Storage', sector: 'Agriculture', location: 'Karnataka', matchScore: 98 },
        { id: 102, title: 'AI-Based Diagnostic Tool', sector: 'Healthcare', location: 'Tamil Nadu', matchScore: 95 },
        { id: 103, title: 'Organic Waste Composter', sector: 'Sustainability', location: 'Maharashtra', matchScore: 92 },
    ];

    return (
        <div className="px-6 space-y-8">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                    <p className="text-gray-500">Welcome back, Global Health Fund</p>
                </div>
                <div className="flex gap-3">
                    <Link
                        to="/institution/reports"
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors"
                    >
                        Impact Reports
                    </Link>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-md transition-all">
                        Edit Matching Criteria
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-lg ${stat.bg}`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.match ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                {stat.match ? '+24% this month' : 'Updated today'}
                            </span>
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                        <p className="text-gray-500 text-sm">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column - Filters & Discovery */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                <SlidersHorizontal className="w-5 h-5 text-gray-500" />
                                Refine Your Feed
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Sector</label>
                                <div className="relative">
                                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <select
                                        value={sectorFilter}
                                        onChange={(e) => setSectorFilter(e.target.value)}
                                        className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white transition-colors"
                                    >
                                        <option value="All">All Sectors</option>
                                        <option value="Healthcare">Healthcare</option>
                                        <option value="Agriculture">Agriculture</option>
                                        <option value="Education">Education</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <select
                                        value={locationFilter}
                                        onChange={(e) => setLocationFilter(e.target.value)}
                                        className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white transition-colors"
                                    >
                                        <option value="All">All Locations</option>
                                        <option value="Tamil Nadu">Tamil Nadu</option>
                                        <option value="Karnataka">Karnataka</option>
                                        <option value="Maharashtra">Maharashtra</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Innovation Stage</label>
                                <select className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white transition-colors">
                                    <option>All Stages</option>
                                    <option>Prototype</option>
                                    <option>Pilot</option>
                                    <option>Scale-up</option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
                            <Link to="/institution/innovations" className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
                                View Verified Innovations <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl shadow-lg p-8 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold mb-2">New High-Potential Match Found</h3>
                            <p className="text-blue-100 mb-6 max-w-lg">
                                "Smart Maternal Health Kit" aligns 98% with your focus on Rural Healthcare in Tamil Nadu.
                            </p>
                            <Link to="/institution/innovations/102" className="inline-block px-6 py-3 bg-white text-blue-700 font-bold rounded-lg hover:shadow-lg transition-transform hover:-translate-y-1">
                                Review Innovation
                            </Link>
                        </div>
                        <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
                            <Zap className="w-64 h-64" />
                        </div>
                    </div>
                </div>

                {/* Right Column - Top Matches */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Top Matches for You</h3>
                        <div className="space-y-4">
                            {recentMatches.map((match) => (
                                <div key={match.id} className="p-4 border border-gray-100 rounded-lg hover:border-blue-200 hover:bg-blue-50/50 transition-all cursor-pointer group">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                                            {match.matchScore}% Match
                                        </span>
                                        <span className="text-xs text-gray-500">{match.sector}</span>
                                    </div>
                                    <h4 className="font-bold text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">{match.title}</h4>
                                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
                                        <MapPin className="w-3 h-3" />
                                        {match.location}
                                    </div>
                                    <Link to={`/institution/innovations/${match.id}`} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                                        View Details
                                    </Link>
                                </div>
                            ))}
                        </div>
                        <Link to="/institution/innovations" className="block mt-6 text-center text-sm font-medium text-gray-600 hover:text-blue-600">
                            View All Matches
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
