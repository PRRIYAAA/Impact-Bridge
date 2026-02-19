import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Network, MapPin, Target, TrendingUp, CheckCircle, Building2, Handshake, DollarSign } from 'lucide-react';
import { StageProgress } from '../../components/StageProgress';

export function Stage4MatchingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { userData, stage1Data, evidenceFile, stage2Data } = location.state || {};

  const [isConfirming, setIsConfirming] = useState(false);

  // Generate matched institutions based on innovation data
  const matchedInstitutions = [
    {
      id: 1,
      name: stage1Data?.sector === 'Healthcare' 
        ? 'National Rural Health Mission' 
        : 'Grassroots Innovation Foundation',
      type: stage1Data?.sector === 'Healthcare' ? 'Government Agency' : 'NGO',
      icon: stage1Data?.sector === 'Healthcare' ? Building2 : Handshake,
      sector: stage1Data?.sector || 'Agriculture',
      location: userData?.location?.includes('Tamil Nadu') ? 'Tamil Nadu' : 'Karnataka',
      matchPercentage: 94,
      color: 'from-blue-600 to-blue-400',
      matchReasons: [
        'Sector alignment with innovation focus',
        'Geographic overlap with pilot region',
        'Active funding for grassroots innovations',
        'Technical support infrastructure available'
      ]
    },
    {
      id: 2,
      name: stage1Data?.sector === 'Healthcare'
        ? 'Healthcare Innovation Consortium'
        : 'Indian Institute of Agricultural Sciences',
      type: stage1Data?.sector === 'Healthcare' ? 'NGO' : 'Research Institution',
      icon: Handshake,
      sector: stage1Data?.sector || 'Agriculture',
      location: 'Tamil Nadu & Karnataka',
      matchPercentage: 88,
      color: 'from-green-600 to-green-400',
      matchReasons: [
        'Research collaboration opportunities',
        'Validation and testing support',
        'Network of field implementation partners',
        'Documentation and publication support'
      ]
    },
    {
      id: 3,
      name: 'Social Impact Ventures Fund',
      type: 'Impact Funder',
      icon: DollarSign,
      sector: 'Healthcare & Agriculture',
      location: 'Pan-India',
      matchPercentage: 82,
      color: 'from-teal-600 to-teal-400',
      matchReasons: [
        'Early-stage innovation funding available',
        'Scale-up investment for proven models',
        'Impact measurement framework support',
        'Mentorship and advisory services'
      ]
    }
  ];

  const handleConfirmEngagement = async () => {
    setIsConfirming(true);

    // Simulate confirmation
    setTimeout(() => {
      setIsConfirming(false);
      navigate('/submit-innovation/success', { 
        state: { 
          userData,
          stage1Data,
          matchedInstitutions: matchedInstitutions.length
        } 
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-green-600 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Stage 4: Institutional Matching
          </h1>
          <p className="text-lg text-blue-100">
            AI-powered partner alignment based on your innovation profile
          </p>
        </div>
      </section>

      {/* Progress Tracker */}
      <StageProgress currentStage={4} />

      {/* Content Section */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Network className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {matchedInstitutions.length} Institutional Partners Matched
                </h2>
                <p className="text-gray-600">Based on sector, geography, and resource alignment</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-600 p-4 rounded">
              <p className="text-sm text-gray-800">
                <strong>AI Matching Algorithm:</strong> These institutions have been identified as highly compatible 
                partners based on your innovation's sector ({stage1Data?.sector}), location ({userData?.location}), 
                and resource requirements.
              </p>
            </div>
          </div>

          {/* Matched Institutions */}
          <div className="space-y-6 mb-8">
            {matchedInstitutions.map((institution) => {
              const Icon = institution.icon;
              return (
                <div
                  key={institution.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Left Side - Institution Info */}
                    <div className={`md:w-2/5 bg-gradient-to-br ${institution.color} p-8 text-white`}>
                      <div className="flex items-start justify-between mb-6">
                        <Icon className="w-12 h-12" />
                        <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
                          {institution.type}
                        </span>
                      </div>
                      
                      <h3 className="text-2xl font-bold mb-4">{institution.name}</h3>
                      
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Target className="w-4 h-4" />
                          <span>{institution.sector}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4" />
                          <span>{institution.location}</span>
                        </div>
                      </div>

                      {/* Match Percentage */}
                      <div className="mt-6 pt-6 border-t border-white/20">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm opacity-90">Match Score</span>
                          <span className="text-2xl font-bold">{institution.matchPercentage}%</span>
                        </div>
                        <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-white rounded-full transition-all duration-1000"
                            style={{ width: `${institution.matchPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Right Side - Match Reasons */}
                    <div className="md:w-3/5 p-8">
                      <div className="flex items-center gap-2 mb-6">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                        <h4 className="text-lg font-semibold text-gray-900">Why This Match Works</h4>
                      </div>

                      <div className="space-y-4">
                        {institution.matchReasons.map((reason, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            </div>
                            <p className="text-gray-700">{reason}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="bg-blue-50 rounded-lg p-4">
                          <p className="text-sm text-blue-900">
                            <strong>Next Steps:</strong> Once you confirm engagement, this institution will 
                            receive your standardized documentation and can initiate partnership discussions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Engagement Summary */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Engagement Summary</h3>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {matchedInstitutions.length}
                </div>
                <div className="text-sm text-gray-700">Matched Partners</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {Math.round(matchedInstitutions.reduce((sum, inst) => sum + inst.matchPercentage, 0) / matchedInstitutions.length)}%
                </div>
                <div className="text-sm text-gray-700">Avg Match Score</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {stage1Data?.sector || 'Multi'}
                </div>
                <div className="text-sm text-gray-700">Sector Focus</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-600 p-6 rounded mb-6">
              <h4 className="font-semibold text-gray-900 mb-2">What Happens After Confirmation?</h4>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Your innovation profile will be shared with matched institutions</li>
                <li>• Partners can review your standardized documentation</li>
                <li>• You'll receive notifications about partnership opportunities</li>
                <li>• Direct engagement channels will be established</li>
              </ul>
            </div>

            <button
              onClick={handleConfirmEngagement}
              disabled={isConfirming}
              className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {isConfirming ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Confirming Engagement...
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Confirm Engagement with Partners
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
