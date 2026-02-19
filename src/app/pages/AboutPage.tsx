import { AlertTriangle, Target, Users, MapPin } from 'lucide-react';

export function AboutPage() {
  const targetUsers = [
    {
      title: 'Rural Innovators',
      description: 'Grassroots healthcare and agriculture innovators with working prototypes',
    },
    {
      title: 'Rural Entrepreneurs',
      description: 'Small-scale entrepreneurs solving local challenges with innovative solutions',
    },
    {
      title: 'Student Innovators',
      description: 'Young innovators developing practical solutions for community problems',
    },
    {
      title: 'Community Organizations',
      description: 'CBOs and local groups fostering innovation at the grassroots level',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            About Impact Bridge
          </h1>
          <p className="text-xl text-gray-700">
            Building a structured ecosystem for grassroots innovation
          </p>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full mb-6">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="text-sm font-semibold text-red-600">The Challenge</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">
                The Problem We're Solving
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Grassroots innovations in healthcare and agriculture often lack the visibility 
                  and structured documentation needed to attract institutional support.
                </p>
                <p>
                  Without proper verification and standardization, valuable innovations remain 
                  isolated, unable to scale or reach the communities that need them most.
                </p>
                <p>
                  Government agencies, NGOs, and funders struggle to identify authentic, 
                  implementable innovations amidst noise and unverified claims.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 shadow-lg">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">❌</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Lack of Visibility</h3>
                    <p className="text-gray-600">Innovations remain hidden without proper platforms</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">📋</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Unstructured Documentation</h3>
                    <p className="text-gray-600">Informal records fail institutional requirements</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🔍</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">No Verification Process</h3>
                    <p className="text-gray-600">Difficulty distinguishing real impact from claims</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Mission */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-green-600 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full mb-6">
              <Target className="w-5 h-5" />
              <span className="text-sm font-semibold">Our Mission</span>
            </div>
            <h2 className="text-4xl font-bold mb-6">
              Verification Before Visibility
            </h2>
            <p className="text-xl text-blue-50 max-w-3xl mx-auto">
              We ensure every innovation is verified, documented, and matched with the right 
              institutional partners for maximum social impact.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-xl font-semibold mb-3">Structured Verification</h3>
              <p className="text-blue-50">
                Multi-stage verification process ensures authenticity and implementation proof
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
              <div className="text-4xl mb-4">📄</div>
              <h3 className="text-xl font-semibold mb-3">AI Standardization</h3>
              <p className="text-blue-50">
                Convert grassroots narratives into institutional documentation formats
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold mb-3">Smart Matching</h3>
              <p className="text-blue-50">
                AI-powered alignment between innovations and institutional priorities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Users */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">Who We Serve</span>
            </div>
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Target Users
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Connecting diverse innovators with institutional support
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {targetUsers.map((user, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-6 hover:shadow-lg transition-all border border-gray-100"
              >
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {user.title}
                </h3>
                <p className="text-gray-600">
                  {user.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pilot Regions */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-6">
              <MapPin className="w-5 h-5 text-green-600" />
              <span className="text-sm font-semibold text-green-600">Where We Operate</span>
            </div>
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Pilot Regions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                  TN
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Tamil Nadu</h3>
                  <p className="text-gray-600">Southern Innovation Hub</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Focusing on agricultural innovations and rural healthcare solutions across 
                districts with high grassroots innovation activity.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-400 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                  KA
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Karnataka</h3>
                  <p className="text-gray-600">Technology Integration Zone</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Bridging urban tech expertise with rural innovation needs, particularly in 
                smallholder agriculture and primary healthcare.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
