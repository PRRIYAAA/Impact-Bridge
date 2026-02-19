import { Building2, Handshake, FlaskConical, DollarSign, MapPin, Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

export function InstitutionalPartnersPage() {
  const partners = [
    {
      id: 1,
      name: 'National Rural Health Mission',
      type: 'Government Agency',
      icon: Building2,
      sector: 'Healthcare',
      location: 'Tamil Nadu',
      description: 'Government program focused on strengthening rural healthcare infrastructure and innovation adoption',
      focusAreas: ['Primary Healthcare', 'Telemedicine', 'Medical Devices'],
      color: 'from-blue-600 to-blue-400',
    },
    {
      id: 2,
      name: 'Grassroots Innovation Foundation',
      type: 'NGO',
      icon: Handshake,
      sector: 'Agriculture',
      location: 'Karnataka',
      description: 'Non-profit organization supporting smallholder farmers through technology and innovation',
      focusAreas: ['Sustainable Farming', 'Water Conservation', 'Crop Monitoring'],
      color: 'from-green-600 to-green-400',
    },
    {
      id: 3,
      name: 'Indian Institute of Agricultural Sciences',
      type: 'Research Institution',
      icon: FlaskConical,
      sector: 'Agriculture',
      location: 'Karnataka',
      description: 'Premier research institute for agricultural innovation and technology validation',
      focusAreas: ['Crop Science', 'Soil Technology', 'Precision Agriculture'],
      color: 'from-indigo-600 to-indigo-400',
    },
    {
      id: 4,
      name: 'Social Impact Ventures Fund',
      type: 'Impact Funder',
      icon: DollarSign,
      sector: 'Healthcare & Agriculture',
      location: 'Pan-India',
      description: 'Investment fund dedicated to scaling grassroots innovations with proven social impact',
      focusAreas: ['Early-stage Funding', 'Scale-up Support', 'Impact Measurement'],
      color: 'from-teal-600 to-teal-400',
    },
    {
      id: 5,
      name: 'Tamil Nadu Agricultural Department',
      type: 'Government Agency',
      icon: Building2,
      sector: 'Agriculture',
      location: 'Tamil Nadu',
      description: 'State department promoting agricultural innovation and farmer welfare programs',
      focusAreas: ['Farmer Support', 'Technology Adoption', 'Market Linkages'],
      color: 'from-orange-600 to-orange-400',
    },
    {
      id: 6,
      name: 'Healthcare Innovation Consortium',
      type: 'NGO',
      icon: Handshake,
      sector: 'Healthcare',
      location: 'Tamil Nadu & Karnataka',
      description: 'Collaborative network of healthcare organizations supporting rural health innovations',
      focusAreas: ['Medical Devices', 'Digital Health', 'Preventive Care'],
      color: 'from-purple-600 to-purple-400',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Institutional Partners
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Connect with government agencies, NGOs, research institutions, and impact funders
            ready to support grassroots innovations
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-600">Active Partners</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">2</div>
              <div className="text-gray-600">Pilot States</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">50+</div>
              <div className="text-gray-600">Innovations Matched</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-600 mb-2">4</div>
              <div className="text-gray-600">Partner Types</div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Our Partner Ecosystem
            </h2>
            <p className="text-lg text-gray-600">
              Diverse institutions ready to collaborate with verified innovations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.map((partner) => {
              const Icon = partner.icon;
              return (
                <div
                  key={partner.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100"
                >
                  <div className={`bg-gradient-to-br ${partner.color} p-6 text-white`}>
                    <div className="flex items-start justify-between mb-4">
                      <Icon className="w-10 h-10" />
                      <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
                        {partner.type}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{partner.name}</h3>
                    <div className="flex items-center gap-2 text-sm opacity-90">
                      <MapPin className="w-4 h-4" />
                      <span>{partner.location}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Target className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-semibold text-gray-700">
                        {partner.sector}
                      </span>
                    </div>

                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                      {partner.description}
                    </p>

                    <div className="mb-4">
                      <p className="text-xs font-semibold text-gray-700 mb-2">Focus Areas:</p>
                      <div className="flex flex-wrap gap-2">
                        {partner.focusAreas.map((area, index) => (
                          <span
                            key={index}
                            className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={`/institution/innovations?sector=${encodeURIComponent(partner.sector)}`}
                      className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 font-semibold"
                    >
                      Match Innovation
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Want to Become a Partner?
          </h2>
          <p className="text-xl text-blue-50 mb-8">
            Join our network of institutions supporting grassroots innovation
          </p>
          <Link
            to="/partner-with-us"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 font-semibold"
          >
            Partner With Us
          </Link>
        </div>
      </section>
    </div>
  );
}