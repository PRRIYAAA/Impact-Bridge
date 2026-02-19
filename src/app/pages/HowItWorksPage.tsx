import { Upload, FileText, CheckCircle, Network } from 'lucide-react';
import { Link } from 'react-router';

export function HowItWorksPage() {
  const stages = [
    {
      number: 1,
      title: 'Innovation Verification',
      subtitle: 'Proof of Concept',
      icon: Upload,
      color: 'from-blue-600 to-blue-400',
      description: 'Begin with evidence-based submission to establish authenticity',
      features: [
        'Upload prototype photos and videos',
        'Submit proof of implementation',
        'Document real-world usage',
        'Provide testimonials or community feedback',
      ],
    },
    {
      number: 2,
      title: 'Structured Digital Submission',
      subtitle: 'Guided Documentation',
      icon: FileText,
      color: 'from-green-600 to-green-400',
      description: 'Step-by-step prompts reduce ambiguity and ensure completeness',
      features: [
        'Guided questions about innovation',
        'Problem statement clarification',
        'Solution description framework',
        'Impact measurement metrics',
      ],
    },
    {
      number: 3,
      title: 'AI Documentation Standardization',
      subtitle: 'Institutional Format',
      icon: CheckCircle,
      color: 'from-indigo-600 to-indigo-400',
      description: 'AI converts grassroots narratives into professional documentation',
      features: [
        'Automatic format conversion',
        'Technical documentation generation',
        'Impact assessment summary',
        'Scalability analysis report',
      ],
    },
    {
      number: 4,
      title: 'Institutional Matching',
      subtitle: 'Partner Alignment',
      icon: Network,
      color: 'from-teal-600 to-teal-400',
      description: 'AI-powered matching connects innovations with relevant partners',
      features: [
        'Sector-based partner matching',
        'Geographic relevance analysis',
        'Resource requirement alignment',
        'Partnership opportunity notifications',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            How It Works
          </h1>
          <p className="text-xl text-gray-700">
            A structured 4-stage journey from innovation to institutional partnership
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-16">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative ${
                    isEven ? 'md:mr-12' : 'md:ml-12'
                  }`}
                >
                  {/* Timeline line */}
                  {index < stages.length - 1 && (
                    <div className="hidden md:block absolute left-1/2 top-32 w-0.5 h-32 bg-gradient-to-b from-gray-300 to-transparent transform -translate-x-1/2"></div>
                  )}

                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Content */}
                    <div className={`${isEven ? 'md:order-1' : 'md:order-2'} space-y-4`}>
                      <div className="flex items-center gap-4 mb-6">
                        <div className={`w-16 h-16 bg-gradient-to-br ${stage.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-500 mb-1">
                            Stage {stage.number}
                          </div>
                          <h2 className="text-2xl font-bold text-gray-900">
                            {stage.title}
                          </h2>
                          <p className="text-sm text-gray-600">{stage.subtitle}</p>
                        </div>
                      </div>

                      <p className="text-lg text-gray-700">
                        {stage.description}
                      </p>

                      <div className="space-y-3 mt-6">
                        {stage.features.map((feature, fIndex) => (
                          <div key={fIndex} className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <CheckCircle className="w-3 h-3 text-green-600" />
                            </div>
                            <span className="text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Visual */}
                    <div className={`${isEven ? 'md:order-2' : 'md:order-1'}`}>
                      <div className={`bg-gradient-to-br ${stage.color} rounded-2xl p-8 shadow-xl relative overflow-hidden`}>
                        <div className="absolute inset-0 opacity-10">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-2xl"></div>
                          <div className="absolute bottom-0 left-0 w-40 h-40 bg-white rounded-full blur-2xl"></div>
                        </div>
                        <div className="relative text-white text-center py-12">
                          <div className="text-6xl font-bold mb-4 opacity-20">
                            {String(stage.number).padStart(2, '0')}
                          </div>
                          <Icon className="w-20 h-20 mx-auto" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Summary */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Why This Process Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A systematic approach ensures quality, credibility, and effective matching
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Verification First
              </h3>
              <p className="text-gray-600">
                Evidence-based approach ensures only authentic, implemented innovations proceed
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                AI-Powered
              </h3>
              <p className="text-gray-600">
                Technology bridges the documentation gap between grassroots and institutions
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Smart Matching
              </h3>
              <p className="text-gray-600">
                Algorithmic alignment maximizes the probability of successful partnerships
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-blue-50 mb-8">
            Submit your innovation today and enter Stage 1: Verification
          </p>
          <Link
            to="/submit-innovation"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 font-semibold"
          >
            Submit Innovation Now
          </Link>
        </div>
      </section>
    </div>
  );
}