import { Link } from 'react-router';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">IB</span>
              </div>
              <span className="text-xl font-semibold">Impact Bridge</span>
            </div>
            <p className="text-gray-300 mb-4">
              AI-Enabled Partnership Infrastructure for Grassroots Innovation
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-8 h-8 rounded bg-blue-600/20 flex items-center justify-center">
                <span className="text-xs">SDG</span>
              </div>
              <span>Aligned with SDG 17.6</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                About
              </Link>
              <Link to="/how-it-works" className="text-gray-300 hover:text-white transition-colors">
                How It Works
              </Link>
              <Link to="/institutional-partners" className="text-gray-300 hover:text-white transition-colors">
                Partners
              </Link>
              <Link to="/submit-innovation" className="text-gray-300 hover:text-white transition-colors">
                Submit Innovation
              </Link>
              <Link to="/partner-with-us" className="text-gray-300 hover:text-white transition-colors">
                Partner With Us
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="flex flex-col gap-3 text-gray-300">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-green-400" />
                <span>contact@impactbridge.org</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-green-400" />
                <span>+91 8000 1234 56</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-green-400 mt-1" />
                <span>Pilot Regions: Tamil Nadu & Karnataka, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© 2026 Impact Bridge. Supporting SDG 17.6 – Knowledge Sharing & Technology Cooperation</p>
        </div>
      </div>
    </footer>
  );
}
