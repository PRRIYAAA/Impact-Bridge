import { useState, useEffect } from 'react';
import {
    Search,
    MapPin,
    Target,
    Zap,
    Heart,
    Briefcase,
    ArrowRight
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router';

export function InnovationDiscoveryPage() {
    const [searchParams] = useSearchParams();
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const sectorParam = searchParams.get('sector');
        if (sectorParam) {
            // Handle composite sectors like "Healthcare & Agriculture"
            if (sectorParam.includes('&')) {
                setFilter('All');
            } else if (['Healthcare', 'Agriculture', 'Sustainability', 'Education'].includes(sectorParam)) {
                setFilter(sectorParam);
            } else {
                setFilter('All');
            }
        }
    }, [searchParams]);

    const innovations = [
        {
            id: 1,
            title: 'Solar-Powered Cold Storage',
            sector: 'Agriculture',
            brief: 'Off-grid cold storage solution for smallholder farmers to reduce post-harvest losses.',
            location: 'Karnataka',
            stage: 'Pilot',
            matchScore: 98,
            tags: ['Renewable Energy', 'Food Security'],
            image: 'https://images.unsplash.com/photo-1622019446487-19ce74338d7b?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 2,
            title: 'AI-Based Diagnostic Tool',
            sector: 'Healthcare',
            brief: 'Low-cost, smartphone-based diagnostic tool for early detection of diabetic retinopathy.',
            location: 'Tamil Nadu',
            stage: 'Prototype',
            matchScore: 95,
            tags: ['AI/ML', 'Preventative Care'],
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2076&auto=format&fit=crop'
        },
        {
            id: 3,
            title: 'Organic Waste Composter',
            sector: 'Sustainability',
            brief: 'Community-scale organic waste composter utilizing standardized enzymatic acceleration.',
            location: 'Maharashtra',
            stage: 'Scale-up',
            matchScore: 92,
            tags: ['Waste Management', 'Circular Economy'],
            image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 4,
            title: 'Drought-Resistant Seed Bank',
            sector: 'Agriculture',
            brief: 'Collaborative seed bank preserving and distributing indigenous drought-resistant crop varieties.',
            location: 'Andhra Pradesh',
            stage: 'Implementation',
            matchScore: 89,
            tags: ['Biodiversity', 'Climate Resilience'],
            image: 'https://images.unsplash.com/photo-1492496913980-50130bc378ec?q=80&w=2070&auto=format&fit=crop'
        },
        {
            id: 5,
            title: 'Telemedicine Kiosk Network',
            sector: 'Healthcare',
            brief: 'Network of solar-powered telemedicine kiosks connecting rural patients with city doctors.',
            location: 'Odisha',
            stage: 'Scale-up',
            matchScore: 85,
            tags: ['Digital Health', 'Rural Access'],
            image: 'https://images.unsplash.com/photo-1516574187841-6930190ba324?q=80&w=2070&auto=format&fit=crop'
        },
    ];

    return (
        <div className="px-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Innovation Discovery</h1>
                    <p className="text-gray-500">Browse verified innovations matched to your impact goals.</p>
                </div>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search innovations..."
                            className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-64"
                        />
                    </div>
                    <button className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-medium">
                        Search
                    </button>
                </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
                {['All', 'Healthcare', 'Agriculture', 'Sustainability', 'Education'].map((tag) => (
                    <button
                        key={tag}
                        onClick={() => setFilter(tag)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === tag
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        {tag}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {innovations.filter(innov => filter === 'All' || innov.sector === filter).map((innovation) => (
                    <div key={innovation.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col group">
                        <div className="h-48 overflow-hidden relative">
                            <img
                                src={innovation.image}
                                alt={innovation.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur text-blue-700 text-xs font-bold px-2 py-1 rounded-lg shadow-sm">
                                <Zap className="w-3 h-3 fill-current" />
                                {innovation.matchScore}% Match
                            </div>
                        </div>
                        <div className="p-6 flex-1">
                            <div className="flex justify-between items-start mb-4">
                                <span className={`text-xs font-semibold px-2 py-1 rounded ${innovation.sector === 'Healthcare' ? 'bg-rose-100 text-rose-700' :
                                        innovation.sector === 'Agriculture' ? 'bg-green-100 text-green-700' :
                                            'bg-blue-100 text-blue-700'
                                    }`}>
                                    {innovation.sector}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{innovation.title}</h3>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                {innovation.brief}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {innovation.tags.map(tag => (
                                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-50">
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    {innovation.location}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Target className="w-3 h-3" />
                                    {innovation.stage}
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 px-6 py-3 flex items-center justify-between border-t border-gray-100">
                            <button className="text-gray-400 hover:text-rose-500 transition-colors">
                                <Heart className="w-5 h-5" />
                            </button>
                            <div className="flex gap-2">
                                <button className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-1.5">
                                    Details
                                </button>
                                <Link
                                    to={`/institution/innovations/${innovation.id}`}
                                    className="text-sm font-semibold bg-white border border-gray-200 text-blue-600 hover:border-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1"
                                >
                                    View Profile
                                    <ArrowRight className="w-3 h-3" />
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
