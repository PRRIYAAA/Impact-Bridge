import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Upload, CheckCircle, AlertCircle, ArrowRight, FileText } from 'lucide-react';
import { StageProgress } from '../../components/StageProgress';

export function Stage1VerificationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const userData = location.state?.userData || {};

  const [formData, setFormData] = useState({
    innovationTitle: '',
    sector: '',
    innovationStage: '',
  });
  const [fileName, setFileName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      if (errors.evidence) {
        setErrors(prev => ({ ...prev, evidence: '' }));
      }
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.innovationTitle.trim()) newErrors.innovationTitle = 'Innovation title is required';
    if (!formData.sector) newErrors.sector = 'Please select a sector';
    if (!formData.innovationStage) newErrors.innovationStage = 'Please select innovation stage';

    // Evidence is mandatory for "Implemented" stage
    if (formData.innovationStage === 'Implemented' && !fileName) {
      newErrors.evidence = 'Evidence upload is mandatory for implemented innovations';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate verification
    setTimeout(() => {
      setIsSubmitting(false);
      // Navigate to Stage 2 with all data
      navigate('/submit-innovation/stage-2-submission', { 
        state: { 
          userData,
          stage1Data: formData,
          evidenceFile: fileName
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
            Stage 1: Innovation Verification
          </h1>
          <p className="text-lg text-blue-100">
            Provide evidence of your innovation's authenticity
          </p>
        </div>
      </section>

      {/* Progress Tracker */}
      <StageProgress currentStage={1} />

      {/* Form Section */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Innovation Details & Evidence
                  </h2>
                  <p className="text-gray-600">Help us verify your innovation</p>
                </div>
              </div>
              <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded">
                <p className="text-sm text-green-900">
                  <strong>Verification Principle:</strong> We verify authenticity before providing visibility. 
                  Upload photos, videos, or documents showing your prototype or field implementation.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Innovation Title */}
              <div>
                <label htmlFor="innovationTitle" className="block text-gray-700 mb-2">
                  Innovation Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="innovationTitle"
                  name="innovationTitle"
                  value={formData.innovationTitle}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.innovationTitle ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter a clear, descriptive title"
                />
                {errors.innovationTitle && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.innovationTitle}
                  </p>
                )}
              </div>

              {/* Sector */}
              <div>
                <label htmlFor="sector" className="block text-gray-700 mb-2">
                  Innovation Sector <span className="text-red-500">*</span>
                </label>
                <select
                  id="sector"
                  name="sector"
                  value={formData.sector}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.sector ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select sector</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Agriculture">Agriculture</option>
                </select>
                {errors.sector && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.sector}
                  </p>
                )}
              </div>

              {/* Innovation Stage */}
              <div>
                <label htmlFor="innovationStage" className="block text-gray-700 mb-2">
                  Current Stage <span className="text-red-500">*</span>
                </label>
                <select
                  id="innovationStage"
                  name="innovationStage"
                  value={formData.innovationStage}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.innovationStage ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select stage</option>
                  <option value="Concept">Concept (Idea with initial research)</option>
                  <option value="Implemented">Implemented (Working prototype or in-field use)</option>
                </select>
                {errors.innovationStage && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.innovationStage}
                  </p>
                )}
              </div>

              {/* Upload Evidence */}
              <div>
                <label htmlFor="evidence" className="block text-gray-700 mb-2">
                  Upload Evidence {formData.innovationStage === 'Implemented' && <span className="text-red-500">*</span>}
                  {formData.innovationStage === 'Concept' && <span className="text-gray-500 text-sm"> (Optional but recommended)</span>}
                </label>
                <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                  errors.evidence ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-blue-400 bg-gray-50'
                }`}>
                  <Upload className={`w-12 h-12 mx-auto mb-3 ${errors.evidence ? 'text-red-400' : 'text-gray-400'}`} />
                  <label htmlFor="evidence" className="cursor-pointer">
                    <span className="text-blue-600 hover:text-blue-700 font-semibold">
                      Click to upload
                    </span>
                    <span className="text-gray-600"> or drag and drop</span>
                  </label>
                  <p className="text-sm text-gray-500 mt-2">
                    Photos of prototype, videos of field testing, or implementation reports
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Supported formats: Images, Videos, PDF (Max 10MB)
                  </p>
                  {fileName && (
                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">{fileName}</span>
                    </div>
                  )}
                  <input
                    type="file"
                    id="evidence"
                    name="evidence"
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*,video/*,.pdf,.doc,.docx"
                  />
                </div>
                {errors.evidence && (
                  <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.evidence}
                  </p>
                )}
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  What Happens Next?
                </h3>
                <ul className="text-sm text-blue-800 space-y-1 ml-7">
                  <li>• Your evidence will be reviewed by our verification team</li>
                  <li>• You'll move to Stage 2: Structured Digital Submission</li>
                  <li>• AI will help format your innovation for institutional partners</li>
                </ul>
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
                      Verifying...
                    </>
                  ) : (
                    <>
                      Complete Verification & Continue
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
