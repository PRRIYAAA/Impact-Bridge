import { Download, PieChart as PieChartIcon, TrendingUp, Users, DollarSign } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend
} from 'recharts';

export function ImpactReportsPage() {

    const handleDownload = async () => {
        const element = document.getElementById('report-content');
        if (!element) return;

        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('Impact_Bridge_Report.pdf');
    };

    const sectorData = [
        { name: 'Healthcare', value: 45 },
        { name: 'Agriculture', value: 35 },
        { name: 'Education', value: 15 },
        { name: 'Sustainability', value: 5 },
    ];

    const fundingData = [
        { name: 'Jan', proposed: 40, approved: 24 },
        { name: 'Feb', proposed: 30, approved: 13 },
        { name: 'Mar', proposed: 20, approved: 58 },
        { name: 'Apr', proposed: 27, approved: 39 },
        { name: 'May', proposed: 18, approved: 48 },
    ];

    const COLORS = ['#ef4444', '#22c55e', '#3b82f6', '#f59e0b'];

    return (
        <div className="px-6 space-y-8" id="report-content">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Impact Reports</h1>
                    <p className="text-gray-500">Platform-level insights and performance metrics.</p>
                </div>
                <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm transition-colors"
                >
                    <Download className="w-4 h-4" />
                    Download PDF Report
                </button>
            </div>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">Verified Innovations</div>
                    <div className="text-3xl font-bold text-gray-900">142</div>
                    <div className="text-green-600 text-xs font-medium mt-1 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> +12% from last month
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">Institutional Matches</div>
                    <div className="text-3xl font-bold text-gray-900">48</div>
                    <div className="text-blue-600 text-xs font-medium mt-1 flex items-center gap-1">
                        <Users className="w-3 h-3" /> 28 Active Collaborations
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">Total Funding</div>
                    <div className="text-3xl font-bold text-gray-900">₹2.4 Cr</div>
                    <div className="text-amber-600 text-xs font-medium mt-1 flex items-center gap-1">
                        <DollarSign className="w-3 h-3" /> Capital Deployed
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">Avg Match Score</div>
                    <div className="text-3xl font-bold text-gray-900">92%</div>
                    <div className="text-gray-400 text-xs mt-1">
                        High Compatibility
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Sector Distribution */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <PieChartIcon className="w-5 h-5 text-gray-500" />
                        Sector Distribution
                    </h3>
                    <div className="h-80 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={sectorData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {sectorData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-gray-900">100%</div>
                                <div className="text-xs text-gray-500 text-center">Coverage</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Funding Flow */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-gray-500" />
                        Funding Flow Summary
                    </h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={fundingData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                                barGap={8}
                            >
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                <Bar name="Proposed (Lakhs)" dataKey="proposed" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                                <Bar name="Approved (Lakhs)" dataKey="approved" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-6 font-semibold">Geographic Distribution Highlights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            <span className="font-medium text-gray-700">Tamil Nadu</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900">84 <span className="text-xs text-gray-500 font-normal">Innovations</span></span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span className="font-medium text-gray-700">Karnataka</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900">58 <span className="text-xs text-gray-500 font-normal">Innovations</span></span>
                    </div>
                </div>
            </div>
        </div>
    );
}
