import {
    Building2,
    MapPin,
    Target,
    Clock,
    CheckCircle2,
    MessageSquare,
    ArrowRight,
    TrendingUp
} from 'lucide-react';
import { Link } from 'react-router';

export function MatchManagementPage() {
    const matches = [
        {
            id: 102,
            title: 'Smart Maternal Health Kit',
            organization: 'RuralHealth Innovators',
            sector: 'Healthcare',
            location: 'Tamil Nadu',
            status: 'Discussion',
            date: 'Feb 15, 2026',
            matchScore: 98,
            nextAction: 'Schedule technical review call',
        },
        {
            id: 101,
            title: 'Solar-Powered Cold Storage',
            organization: 'EcoChill Solutions',
            sector: 'Agriculture',
            location: 'Karnataka',
            status: 'Pending',
            date: 'Feb 18, 2026',
            matchScore: 95,
            nextAction: 'Awaiting innovator response',
        },
        {
            id: 105,
            title: 'Digital Literacy Platform',
            organization: 'EduTech For All',
            sector: 'Education',
            location: 'Pan-India',
            status: 'Approved',
            date: 'Jan 20, 2026',
            matchScore: 92,
            nextAction: 'Pilot agreement signing',
        },
    ];

    return (
        <div className="px-6 space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Match Management</h1>
                    <p className="text-gray-500">Track and manage your active collaborations.</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Innovation</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Match Score</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Next Action</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {matches.map((match) => (
                                <tr key={match.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div>
                                                <div className="font-bold text-gray-900">{match.title}</div>
                                                <div className="text-sm text-gray-500">{match.organization}</div>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className={`text-xs px-2 py-0.5 rounded ${match.sector === 'Healthcare' ? 'bg-rose-100 text-rose-700' :
                                                            match.sector === 'Agriculture' ? 'bg-green-100 text-green-700' :
                                                                'bg-blue-100 text-blue-700'
                                                        }`}>
                                                        {match.sector}
                                                    </span>
                                                    <span className="text-xs text-gray-400 flex items-center gap-0.5">
                                                        <MapPin className="w-3 h-3" /> {match.location}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${match.status === 'Approved' ? 'bg-green-100 text-green-700' :
                                                match.status === 'Discussion' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-amber-100 text-amber-700'
                                            }`}>
                                            {match.status === 'Approved' && <CheckCircle2 className="w-3.5 h-3.5" />}
                                            {match.status === 'Discussion' && <MessageSquare className="w-3.5 h-3.5" />}
                                            {match.status === 'Pending' && <Clock className="w-3.5 h-3.5" />}
                                            {match.status}
                                        </span>
                                        <div className="text-xs text-gray-400 mt-1">Since {match.date}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 w-24 bg-gray-200 rounded-full h-2">
                                                <div
                                                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full"
                                                    style={{ width: `${match.matchScore}%` }}
                                                />
                                            </div>
                                            <span className="text-sm font-bold text-gray-700">{match.matchScore}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                            <Target className="w-4 h-4 text-orange-500" />
                                            {match.nextAction}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Link
                                            to={`/institution/matches/${match.id}/analytics`}
                                            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                                        >
                                            <TrendingUp className="w-4 h-4 mr-2 text-blue-600" />
                                            View Details & Analytics
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
