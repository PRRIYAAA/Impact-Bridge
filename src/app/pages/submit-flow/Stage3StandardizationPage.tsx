import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Cpu, FileText, CheckCircle, ArrowRight, Zap } from 'lucide-react';
import { StageProgress } from '../../components/StageProgress';

export function Stage3StandardizationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { userData, stage1Data, evidenceFile, stage2Data } = location.state || {};

  const [isProcessing, setIsProcessing] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate AI processing
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsProcessing(false);
          return 100;
        }
        return prev + 10;
      });
    }, 250);

    return () => clearInterval(timer);
  }, []);

  const handleProceed = () => {
    navigate('/submit-innovation/stage-4-matching', { 
      state: { 
        userData,
        stage1Data,
        evidenceFile,
        stage2Data
      } 
    });
  };

  // Generate standardized documentation
  const standardizedDoc = {
    problemDefinition: `The innovation addresses ${stage1Data?.sector || 'the target sector'} challenges in rural ${userData?.location || 'areas'}. ${stage2Data?.problemStatement || 'Specific community needs identified through field research.'} This represents a critical gap in current service delivery affecting vulnerable populations.`,
    
    solutionMechanism: `Innovation Title: "${stage1Data?.innovationTitle || 'Grassroots Innovation'}" 
    
Technical Approach: ${stage2Data?.solutionDescription || 'Innovative solution design'}

Implementation Status: ${stage1Data?.innovationStage || 'Development'} stage with documented evidence of functionality.

Key Features:
• Community-driven design approach
• Cost-effective implementation model  
• Scalable architecture for regional deployment
• Measurable impact indicators`,

    costLogic: `Resource Requirements: ${stage2Data?.resourceRequirements || 'To be determined based on scale'}

Budget Justification:
• Material and manufacturing costs optimized for local context
• Training and capacity building included
• Sustainability model through local partnerships
• Expected ROI through social impact metrics`,

    scalabilityNotes: `Implementation Context: ${stage2Data?.implementationContext || 'Initial field validation completed'}

Scaling Strategy:
• Phase 1: Pilot validation in ${userData?.location || 'target region'}
• Phase 2: District-wide expansion through institutional partnerships
• Phase 3: State-level deployment with monitoring framework

Expected Outcomes: ${stage2Data?.intendedOutcomes || 'Measurable social impact'}

Risk Mitigation: Community acceptance validated, technical feasibility proven, partnerships identified.`
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-green-600 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Stage 3: AI Documentation Standardization
          </h1>
          <p className="text-lg text-blue-100">
            Converting grassroots narrative into institutional format
          </p>
        </div>
      </section>

      {/* Progress Tracker */}
      <StageProgress currentStage={3} />

      {/* Content Section */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          {isProcessing ? (
            /* Processing Animation */
            <div className="bg-white rounded-xl shadow-lg p-12">
              <div className="text-center">
                <div className="relative inline-block mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center animate-pulse">
                    <Cpu className="w-12 h-12 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2">
                    <Zap className="w-8 h-8 text-yellow-500 animate-bounce" />
                  </div>
                </div>

                <h2 className="text-3xl font-bold mb-4 text-gray-900">
                  AI Processing Your Innovation
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Standardizing documentation for institutional partners...
                </p>

                {/* Progress Bar */}
                <div className="max-w-md mx-auto mb-8">
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-600 to-green-600 transition-all duration-300 ease-out"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{progress}% Complete</p>
                </div>

                {/* Processing Steps */}
                <div className="grid md:grid-cols-4 gap-4 mt-12">
                  {[
                    { icon: FileText, label: 'Analyzing Content', done: progress > 25 },
                    { icon: Cpu, label: 'Structuring Data', done: progress > 50 },
                    { icon: CheckCircle, label: 'Formatting Document', done: progress > 75 },
                    { icon: Zap, label: 'Finalizing', done: progress >= 100 },
                  ].map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <div key={index} className={`p-4 rounded-lg border-2 transition-all ${
                        step.done 
                          ? 'border-green-500 bg-green-50' 
                          : 'border-gray-200 bg-gray-50'
                      }`}>
                        <Icon className={`w-8 h-8 mx-auto mb-2 ${
                          step.done ? 'text-green-600' : 'text-gray-400'
                        }`} />
                        <p className={`text-sm font-medium ${
                          step.done ? 'text-green-700' : 'text-gray-500'
                        }`}>
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            /* Standardized Document Preview */
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Standardization Complete
                    </h2>
                    <p className="text-gray-600">Your innovation is now in institutional format</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-600 p-4 rounded mb-8">
                  <p className="text-sm text-gray-800">
                    <strong>AI Transformation:</strong> Your grassroots narrative has been converted into 
                    structured documentation that meets institutional requirements for evaluation and funding decisions.
                  </p>
                </div>

                {/* Standardized Document Sections */}
                <div className="space-y-6">
                  {/* Problem Definition */}
                  <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-lg font-semibold text-blue-600 mb-3 flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm">
                        1
                      </div>
                      Problem Definition
                    </h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {standardizedDoc.problemDefinition}
                    </p>
                  </div>

                  {/* Solution Mechanism */}
                  <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-lg font-semibold text-green-600 mb-3 flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm">
                        2
                      </div>
                      Solution Mechanism
                    </h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {standardizedDoc.solutionMechanism}
                    </p>
                  </div>

                  {/* Cost Logic */}
                  <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-lg font-semibold text-purple-600 mb-3 flex items-center gap-2">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-sm">
                        3
                      </div>
                      Cost Logic
                    </h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {standardizedDoc.costLogic}
                    </p>
                  </div>

                  {/* Scalability Notes */}
                  <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-lg font-semibold text-teal-600 mb-3 flex items-center gap-2">
                      <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center text-sm">
                        4
                      </div>
                      Scalability Notes
                    </h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {standardizedDoc.scalabilityNotes}
                    </p>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                    <h3 className="font-semibold text-blue-900 mb-2">Ready for Institutional Matching</h3>
                    <p className="text-sm text-blue-800">
                      Your standardized documentation is now ready for AI-powered matching with relevant 
                      institutional partners based on sector alignment, geographic focus, and resource availability.
                    </p>
                  </div>

                  <button
                    onClick={handleProceed}
                    className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-semibold flex items-center justify-center gap-2"
                  >
                    Proceed to Matching
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
