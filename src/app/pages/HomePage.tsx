import { Link } from 'react-router';
import { ArrowRight, CheckCircle, Upload, FileText, Network, Target } from 'lucide-react';

export function HomePage() {
  const stages = [
    {
      number: '01',
      title: 'Innovation Verification',
      description: 'Upload prototype photos/videos and proof of implementation',
      icon: Upload,
    },
    {
      number: '02',
      title: 'Structured Digital Submission',
      description: 'Guided prompts to reduce ambiguity and ensure clarity',
      icon: FileText,
    },
    {
      number: '03',
      title: 'AI Documentation Standardization',
      description: 'System converts responses into institutional format',
      icon: CheckCircle,
    },
    {
      number: '04',
      title: 'Institutional Matching',
      description: 'AI-assisted partner alignment for maximum impact',
      icon: Network,
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 pt-20 pb-32 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200 mb-6">
            <Target className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-gray-700">Aligned with SDG 17.6</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Impact Bridge
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-700 mb-4 font-medium">
            AI-Enabled Partnership Infrastructure
          </p>
          <p className="text-2xl md:text-3xl text-gray-700 mb-8">
            for Grassroots Innovation
          </p>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
            Connecting grassroots innovators in healthcare and agriculture across Tamil Nadu and 
            Karnataka with government agencies, NGOs, research institutions, and impact funders 
            through structured verification and AI-powered matching.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/submit-innovation"
              onClick={scrollToTop}
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            >
              <span className="font-semibold">Submit Innovation</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              to="/partner-with-us"
              onClick={scrollToTop}
              className="group px-8 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-xl hover:border-blue-600 hover:text-blue-600 transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2"
            >
              <span className="font-semibold">Partner With Us</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* SDG Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-white shadow-xl">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-blue-600">SDG</div>
                    <div className="text-3xl font-bold text-green-600">17.6</div>
                  </div>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-3">
                  Knowledge Sharing & Technology Cooperation
                </h2>
                <p className="text-blue-50 text-lg">
                  Bridging the gap between grassroots innovation and institutional support through 
                  structured verification, standardized documentation, and AI-powered matching.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Workflow */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Structured 4-Stage Model
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From verification to visibility: A systematic approach to connecting innovation with impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <div
                  key={index}
                  className="relative group bg-white rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                >
                  <div className="absolute top-4 right-4 text-5xl font-bold text-gray-100">
                    {stage.number}
                  </div>
                  
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-3 text-gray-900">
                      {stage.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/how-it-works"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-blue-600 hover:text-green-600 transition-colors font-semibold"
            >
              Learn more about our process
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Bridge Innovation with Impact?
          </h2>
          <p className="text-xl text-blue-50 mb-8">
            Join us in building a structured ecosystem for grassroots innovation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/submit-innovation"
              onClick={scrollToTop}
              className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 font-semibold"
            >
              Submit Your Innovation
            </Link>
            <Link
              to="/partner-with-us"
              onClick={scrollToTop}
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300 font-semibold"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
