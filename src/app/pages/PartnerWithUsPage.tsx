import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Building2, CheckCircle, AlertCircle, Handshake } from 'lucide-react';

export function PartnerWithUsPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    institutionName: '',
    type: '',
    sectorFocus: '',
    geographicFocus: '',
    collaborationType: '',
    contactPerson: '',
    email: '',
    phone: '',
    website: '',
    description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.institutionName.trim()) newErrors.institutionName = 'Institution name is required';
    if (!formData.type) newErrors.type = 'Please select institution type';
    if (!formData.sectorFocus.trim()) newErrors.sectorFocus = 'Sector focus is required';
    if (!formData.geographicFocus.trim()) newErrors.geographicFocus = 'Geographic focus is required';
    if (!formData.collaborationType) newErrors.collaborationType = 'Please select collaboration type';
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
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

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Redirect after showing success message
      setTimeout(() => {
        navigate('/institutional-partners');
      }, 3000);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Registration Successful!
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            Your institution profile has been registered. You will receive curated innovation matches.
          </p>
          <div className="bg-blue-50 rounded-xl p-6">
            <p className="text-gray-700">
              <span className="font-semibold">Institution:</span> {formData.institutionName}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Type:</span> {formData.type}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Confirmation sent to:</span> {formData.email}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-green-600 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-6">
            <Handshake className="w-10 h-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Partner With Us
          </h1>
          <p className="text-xl text-blue-50">
            Join our network of institutions supporting grassroots innovation
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Why Partner With Impact Bridge
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Access Verified Innovations
              </h3>
              <p className="text-gray-600">
                Every innovation goes through our rigorous verification process before reaching you
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                AI-Standardized Documentation
              </h3>
              <p className="text-gray-600">
                Professional documentation format meets institutional requirements automatically
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Handshake className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Thematic Alignment Support
              </h3>
              <p className="text-gray-600">
                AI-powered matching ensures innovations align with your strategic priorities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold mb-2 text-gray-900">
              Partner Registration
            </h2>
            <p className="text-gray-600 mb-8">
              Fill out the form below to join our institutional partner network
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Institution Name */}
              <div>
                <label htmlFor="institutionName" className="block text-gray-700 mb-2">
                  Institution Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="institutionName"
                  name="institutionName"
                  value={formData.institutionName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.institutionName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your institution name"
                />
                {errors.institutionName && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.institutionName}
                  </p>
                )}
              </div>

              {/* Type */}
              <div>
                <label htmlFor="type" className="block text-gray-700 mb-2">
                  Institution Type <span className="text-red-500">*</span>
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.type ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select type</option>
                  <option value="Government">Government</option>
                  <option value="NGO">NGO</option>
                  <option value="Research">Research Institution</option>
                  <option value="Funder">Impact Funder</option>
                </select>
                {errors.type && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.type}
                  </p>
                )}
              </div>

              {/* Sector Focus */}
              <div>
                <label htmlFor="sectorFocus" className="block text-gray-700 mb-2">
                  Sector Focus <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="sectorFocus"
                  name="sectorFocus"
                  value={formData.sectorFocus}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.sectorFocus ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Healthcare, Agriculture, Both"
                />
                {errors.sectorFocus && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.sectorFocus}
                  </p>
                )}
              </div>

              {/* Geographic Focus */}
              <div>
                <label htmlFor="geographicFocus" className="block text-gray-700 mb-2">
                  Geographic Focus <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="geographicFocus"
                  name="geographicFocus"
                  value={formData.geographicFocus}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.geographicFocus ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Tamil Nadu, Karnataka, Pan-India"
                />
                {errors.geographicFocus && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.geographicFocus}
                  </p>
                )}
              </div>

              {/* Collaboration Type */}
              <div>
                <label htmlFor="collaborationType" className="block text-gray-700 mb-2">
                  Collaboration Type <span className="text-red-500">*</span>
                </label>
                <select
                  id="collaborationType"
                  name="collaborationType"
                  value={formData.collaborationType}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.collaborationType ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select collaboration type</option>
                  <option value="Pilot">Pilot Implementation</option>
                  <option value="Funding">Funding Support</option>
                  <option value="Research">Research Collaboration</option>
                  <option value="Scale-up">Scale-up Partnership</option>
                </select>
                {errors.collaborationType && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.collaborationType}
                  </p>
                )}
              </div>

              {/* Contact Person */}
              <div>
                <label htmlFor="contactPerson" className="block text-gray-700 mb-2">
                  Contact Person <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="contactPerson"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.contactPerson ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Full name of primary contact"
                />
                {errors.contactPerson && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.contactPerson}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="contact@institution.org"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-gray-700 mb-2">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Website */}
              <div>
                <label htmlFor="website" className="block text-gray-700 mb-2">
                  Website (Optional)
                </label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://www.institution.org"
                />
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-gray-700 mb-2">
                  Brief Description (Optional)
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe your institution's mission and focus areas"
                ></textarea>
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
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Registration
                      <CheckCircle className="w-5 h-5" />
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
