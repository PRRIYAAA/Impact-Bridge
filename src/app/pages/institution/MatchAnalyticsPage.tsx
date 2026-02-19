import { useParams, Link } from 'react-router';
import {
    ArrowLeft,
    Target,
    MapPin,
    TrendingUp,
    Users,
    DollarSign,
    AlertTriangle,
    Calendar,
    CheckCircle2
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';

export function MatchAnalyticsPage() {
    const { id } = useParams();

    // Mock Data
    const matchData = {
        id: id,
        innovation: 'Smart Maternal Health Kit',
        organization: 'RuralHealth Innovators',
        matchScore: 98,
        status: 'Discussion',
        alignment: [
            { name: 'Sector', value: 95 },
            { name: 'Geography', value: 100 },
            { name: 'Scalability', value: 85 },
            { name: 'Impact', value: 92 },
        ],
        timeline: [
            { date: 'Feb 15, 2026', title: 'Interest Expressed', completed: true },
            { date: 'Feb 16, 2026', title: 'Innovator Accepted', completed: true },
            { date: 'Feb 18, 2026', title: 'Preliminary Discussion', completed: true },
            { date: 'Feb 25, 2026', title: 'Proposal Submission', completed: false },
            { date: 'Mar 10, 2026', title: 'Pilot Agreement', completed: false },
        ],
        impactProjection: {
            beneficiaries: '5,000+',
            reach: '12 Villages',
            funding: '₹12,00,000',
            risk: 'Low'
        }
    };

    const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

    const alignmentData = [
        { name: 'Sector Alignment', value: 95 },
        { name: 'Geo Relevance', value: 100 },
        { name: 'Tech Feasibility', value: 88 },
        { name: 'Cost Efficiency', value: 92 },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 space-y-8">

            {/* Header */}
            <div>
                <Link to="/institution/matches" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 mb-4 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Matches
                </Link>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-1">Match Analytics</h1>
                        <p className="text-gray-500 text-lg">
                            Analysis for <span className="font-semibold text-gray-900">{matchData.innovation}</span>
                        </p>
                    </div>
                    <div className="flex items-center gap-3 bg-white p-2 pr-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-12 h-12 rounded-full border-4 border-blue-100 flex items-center justify-center bg-blue-50">
                                <span className="font-bold text-blue-600">{matchData.matchScore}%</span>
                            </div>
                        </div>
                        <div>
                            <div className="text-xs text-gray-500 uppercase font-semibold">Match Score</div>
                            <div className="text-sm font-medium text-green-600">Excellent Fit</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column - Metrics */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Section 2: Alignment Metrics */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Alignment Metrics</h3>
                        <div className="h-72 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={alignmentData}
                                    layout="vertical"
                                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                    <XAxis type="number" domain={[0, 100]} />
                                    <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 12 }} />
                                    <Tooltip
                                        cursor={{ fill: 'transparent' }}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={32}>
                                        {alignmentData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Section 4: Impact Projection */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Estimated Impact Projection</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                                <Users className="w-6 h-6 text-blue-600 mb-2" />
                                <div className="text-2xl font-bold text-gray-900">{matchData.impactProjection.beneficiaries}</div>
                                <div className="text-sm text-gray-600">Expected Beneficiaries</div>
                            </div>
                            <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                                <MapPin className="w-6 h-6 text-purple-600 mb-2" />
                                <div className="text-2xl font-bold text-gray-900">{matchData.impactProjection.reach}</div>
                                <div className="text-sm text-gray-600">Geographic Reach</div>
                            </div>
                            <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                                <DollarSign className="w-6 h-6 text-amber-600 mb-2" />
                                <div className="text-2xl font-bold text-gray-900">{matchData.impactProjection.funding}</div>
                                <div className="text-sm text-gray-600">Funding Required</div>
                            </div>
                            <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                                <AlertTriangle className="w-6 h-6 text-green-600 mb-2" />
                                <div className="text-2xl font-bold text-gray-900">{matchData.impactProjection.risk}</div>
                                <div className="text-sm text-gray-600">Implementation Risk</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Timeline & Status */}
                <div className="space-y-8">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Engagement Timeline</h3>
                        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                            {matchData.timeline.map((step, index) => (
                                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-50 group-hover:bg-slate-100 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                        {step.completed ? (
                                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                                        ) : (
                                            <div className="w-3 h-3 bg-gray-300 rounded-full" />
                                        )}
                                    </div>
                                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-gray-100 bg-white shadow-sm">
                                        <div className="flex items-center justify-between space-x-2 mb-1">
                                            <div className="font-bold text-gray-900 text-sm">{step.title}</div>
                                        </div>
                                        <div className="text-xs text-gray-500 font-medium">{step.date}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-blue-600 p-6 rounded-2xl shadow-lg text-white">
                        <h3 className="text-lg font-bold mb-2">Ready to Proceed?</h3>
                        <p className="text-blue-100 text-sm mb-6">
                            The next step is to review the detailed proposal submitted by the innovator.
                        </p>
                        <button className="w-full py-3 bg-white text-blue-600 font-bold rounded-lg shadow-sm hover:bg-blue-50 transition-colors">
                            Review Proposal
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
