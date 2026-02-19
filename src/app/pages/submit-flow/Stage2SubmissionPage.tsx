import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { FileText, AlertCircle, ArrowRight, Lightbulb } from 'lucide-react';
import { StageProgress } from '../../components/StageProgress';

export function Stage2SubmissionPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { userData, stage1Data, evidenceFile } = location.state || {};

  const [formData, setFormData] = useState({
    problemStatement: '',
    solutionDescription: '',
    implementationContext: '',
    resourceRequirements: '',
    intendedOutcomes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.problemStatement.trim()) newErrors.problemStatement = 'Problem statement is required';
    if (!formData.solutionDescription.trim()) newErrors.solutionDescription = 'Solution description is required';
    if (!formData.implementationContext.trim()) newErrors.implementationContext = 'Implementation context is required';
    if (!formData.resourceRequirements.trim()) newErrors.resourceRequirements = 'Resource requirements are required';
    if (!formData.intendedOutcomes.trim()) newErrors.intendedOutcomes = 'Intended outcomes are required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      // Navigate to Stage 3 with all data
      navigate('/submit-innovation/stage-3-standardization', { 
        state: { 
          userData,
          stage1Data,
          evidenceFile,
          stage2Data: formData
        } 
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-green-600 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Stage 2: Structured Digital Submission
          </h1>
          <p className="text-lg text-blue-100">
            Describe your innovation in detail with guided prompts
          </p>
        </div>
      </section>

      {/* Progress Tracker */}
      <StageProgress currentStage={2} />

      {/* Form Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Detailed Innovation Description
                  </h2>
                  <p className="text-gray-600">Structured prompts ensure clarity and completeness</p>
                </div>
              </div>
              <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded">
                <p className="text-sm text-green-900">
                  <strong>Purpose:</strong> These guided questions help convert grassroots narratives into 
                  formats that institutions understand and require for decision-making.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Problem Statement */}
              <div>
                <label htmlFor="problemStatement" className="block text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-orange-500" />
                    <span className="font-semibold">Problem Statement</span>
                    <span className="text-red-500">*</span>
                  </span>
                </label>
                <p className="text-sm text-gray-600 mb-3">
                  What specific problem does your innovation address? Who faces this problem?
                </p>
                <textarea
                  id="problemStatement"
                  name="problemStatement"
                  value={formData.problemStatement}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.problemStatement ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Example: Rural farmers in Tamil Nadu face unpredictable rainfall patterns, leading to crop failure. They lack real-time weather data and soil moisture information..."
                ></textarea>
                {errors.problemStatement && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.problemStatement}
                  </p>
                )}
              </div>

              {/* Solution Description */}
              <div>
                <label htmlFor="solutionDescription" className="block text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">Solution Description</span>
                    <span className="text-red-500">*</span>
                  </span>
                </label>
                <p className="text-sm text-gray-600 mb-3">
                  How does your innovation solve the problem? What makes it unique or effective?
                </p>
                <textarea
                  id="solutionDescription"
                  name="solutionDescription"
                  value={formData.solutionDescription}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.solutionDescription ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Example: Our low-cost IoT-based soil moisture sensor combined with mobile alerts helps farmers optimize irrigation timing. The system uses locally available materials and runs on solar power..."
                ></textarea>
                {errors.solutionDescription && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.solutionDescription}
                  </p>
                )}
              </div>

              {/* Implementation Context */}
              <div>
                <label htmlFor="implementationContext" className="block text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-blue-500" />
                    <span className="font-semibold">Implementation Context</span>
                    <span className="text-red-500">*</span>
                  </span>
                </label>
                <p className="text-sm text-gray-600 mb-3">
                  Where and how has this been implemented? What was the community response?
                </p>
                <textarea
                  id="implementationContext"
                  name="implementationContext"
                  value={formData.implementationContext}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.implementationContext ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Example: Piloted in 3 villages in Thanjavur district with 50 farmer households. Farmers reported 30% water savings and increased crop yield. Local women's self-help groups helped with distribution..."
                ></textarea>
                {errors.implementationContext && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.implementationContext}
                  </p>
                )}
              </div>

              {/* Resource Requirements */}
              <div>
                <label htmlFor="resourceRequirements" className="block text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-purple-500" />
                    <span className="font-semibold">Resource Requirements</span>
                    <span className="text-red-500">*</span>
                  </span>
                </label>
                <p className="text-sm text-gray-600 mb-3">
                  What resources (funding, expertise, infrastructure) do you need to scale?
                </p>
                <textarea
                  id="resourceRequirements"
                  name="resourceRequirements"
                  value={formData.resourceRequirements}
                  onChange={handleChange}
                  rows={4}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.resourceRequirements ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Example: ₹5 lakhs for manufacturing 500 units, training support for local technicians, partnership with agricultural extension officers for distribution..."
                ></textarea>
                {errors.resourceRequirements && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.resourceRequirements}
                  </p>
                )}
              </div>

              {/* Intended Outcomes */}
              <div>
                <label htmlFor="intendedOutcomes" className="block text-gray-700 mb-2">
                  <span className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-teal-500" />
                    <span className="font-semibold">Intended Outcomes</span>
                    <span className="text-red-500">*</span>
                  </span>
                </label>
                <p className="text-sm text-gray-600 mb-3">
                  What impact do you expect to achieve? How will success be measured?
                </p>
                <textarea
                  id="intendedOutcomes"
                  name="intendedOutcomes"
                  value={formData.intendedOutcomes}
                  onChange={handleChange}
                  rows={4}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.intendedOutcomes ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Example: Reach 5,000 farmers across 50 villages in 2 years. Target 25% increase in water efficiency and 15% increase in crop yield. Reduce farmer distress due to unpredictable weather..."
                ></textarea>
                {errors.intendedOutcomes && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.intendedOutcomes}
                  </p>
                )}
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Next Step: AI Documentation</h3>
                <p className="text-sm text-blue-800">
                  Once you submit, our AI system will convert your responses into standardized 
                  institutional documentation format, making it easier for partners to understand and act.
                </p>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      Proceed to AI Standardization
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
