import { useState } from 'react';
import { Search, Filter, CheckCircle, Clock, ArrowRight } from 'lucide-react';

interface Innovation {
  id: number;
  title: string;
  sector: string;
  stage: string;
  location: string;
  submittedDate: string;
  status: 'Pending' | 'Verified';
  contactName: string;
  email: string;
}

export function AdminDashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sectorFilter, setSectorFilter] = useState('All');

  const innovations: Innovation[] = [
    {
      id: 1,
      title: 'Low-cost Telemedicine Kit',
      sector: 'Healthcare',
      stage: 'Implemented',
      location: 'Chennai, Tamil Nadu',
      submittedDate: '2026-02-15',
      status: 'Verified',
      contactName: 'Priya Kumar',
      email: 'priya.k@email.com',
    },
    {
      id: 2,
      title: 'Smart Irrigation System',
      sector: 'Agriculture',
      stage: 'Implemented',
      location: 'Mysuru, Karnataka',
      submittedDate: '2026-02-14',
      status: 'Verified',
      contactName: 'Rajesh Reddy',
      email: 'rajesh.r@email.com',
    },
    {
      id: 3,
      title: 'Portable Diagnostic Device',
      sector: 'Healthcare',
      stage: 'Concept',
      location: 'Coimbatore, Tamil Nadu',
      submittedDate: '2026-02-16',
      status: 'Pending',
      contactName: 'Anita Sharma',
      email: 'anita.s@email.com',
    },
    {
      id: 4,
      title: 'Organic Pest Control Solution',
      sector: 'Agriculture',
      stage: 'Implemented',
      location: 'Bengaluru, Karnataka',
      submittedDate: '2026-02-13',
      status: 'Verified',
      contactName: 'Venkat Swamy',
      email: 'venkat.s@email.com',
    },
    {
      id: 5,
      title: 'Mobile Health Screening Van',
      sector: 'Healthcare',
      stage: 'Implemented',
      location: 'Madurai, Tamil Nadu',
      submittedDate: '2026-02-17',
      status: 'Pending',
      contactName: 'Lakshmi Nair',
      email: 'lakshmi.n@email.com',
    },
    {
      id: 6,
      title: 'Soil Moisture Monitoring App',
      sector: 'Agriculture',
      stage: 'Concept',
      location: 'Hubli, Karnataka',
      submittedDate: '2026-02-16',
      status: 'Pending',
      contactName: 'Karthik Menon',
      email: 'karthik.m@email.com',
    },
  ];

  const filteredInnovations = innovations.filter((innovation) => {
    const matchesSearch = innovation.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         innovation.contactName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSector = sectorFilter === 'All' || innovation.sector === sectorFilter;
    return matchesSearch && matchesSector;
  });

  const stats = {
    total: innovations.length,
    verified: innovations.filter(i => i.status === 'Verified').length,
    pending: innovations.filter(i => i.status === 'Pending').length,
    healthcare: innovations.filter(i => i.sector === 'Healthcare').length,
    agriculture: innovations.filter(i => i.sector === 'Agriculture').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-green-600 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-blue-50 text-lg">
            Manage and verify submitted innovations
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 px-4 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
              <div className="text-3xl font-bold text-blue-600 mb-1">{stats.total}</div>
              <div className="text-sm text-gray-700">Total Submissions</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
              <div className="text-3xl font-bold text-green-600 mb-1">{stats.verified}</div>
              <div className="text-sm text-gray-700">Verified</div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4">
              <div className="text-3xl font-bold text-orange-600 mb-1">{stats.pending}</div>
              <div className="text-sm text-gray-700">Pending Review</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
              <div className="text-3xl font-bold text-purple-600 mb-1">{stats.healthcare}</div>
              <div className="text-sm text-gray-700">Healthcare</div>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-4">
              <div className="text-3xl font-bold text-teal-600 mb-1">{stats.agriculture}</div>
              <div className="text-sm text-gray-700">Agriculture</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-6 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by innovation title or contact name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Sector Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={sectorFilter}
                onChange={(e) => setSectorFilter(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white cursor-pointer"
              >
                <option value="All">All Sectors</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Agriculture">Agriculture</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Table Section */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Innovation</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Sector</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Stage</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Location</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Contact</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredInnovations.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                        No innovations found matching your criteria
                      </td>
                    </tr>
                  ) : (
                    filteredInnovations.map((innovation) => (
                      <tr key={innovation.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-semibold text-gray-900">{innovation.title}</div>
                          <div className="text-sm text-gray-500">ID: {innovation.id}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            innovation.sector === 'Healthcare'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {innovation.sector}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {innovation.stage}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {innovation.location}
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{innovation.contactName}</div>
                          <div className="text-xs text-gray-500">{innovation.email}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {new Date(innovation.submittedDate).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                            innovation.status === 'Verified'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-orange-100 text-orange-700'
                          }`}>
                            {innovation.status === 'Verified' ? (
                              <CheckCircle className="w-3 h-3" />
                            ) : (
                              <Clock className="w-3 h-3" />
                            )}
                            {innovation.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="inline-flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm font-semibold">
                            Match
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {filteredInnovations.length > 0 && (
            <div className="mt-4 text-center text-sm text-gray-600">
              Showing {filteredInnovations.length} of {innovations.length} innovations
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
