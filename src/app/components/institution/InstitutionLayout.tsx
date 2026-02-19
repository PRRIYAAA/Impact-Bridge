import { Link, Outlet, useLocation } from 'react-router';
import { 
  CreditCard, 
  LayoutDashboard, 
  Search, 
  FileText, 
  BarChart, 
  LogOut,
  Building2,
  Bell
} from 'lucide-react';

export function InstitutionLayout() {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/institution/dashboard', icon: LayoutDashboard },
    { name: 'Discover Innovations', href: '/institution/innovations', icon: Search },
    { name: 'Match Management', href: '/institution/matches', icon: HandshakeIcon }, 
    { name: 'Impact Reports', href: '/institution/reports', icon: BarChart },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="hidden md:flex w-64 flex-col fixed inset-y-0 bg-slate-900 text-white">
        <div className="flex items-center h-16 flex-shrink-0 px-4 bg-slate-950">
          <Building2 className="h-8 w-8 text-blue-400 mr-2" />
          <span className="text-xl font-bold">Impact Bridge</span>
        </div>
        
        <div className="flex-1 flex flex-col overflow-y-auto pt-5 pb-4">
          <nav className="mt-5 flex-1 px-2 space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <item.icon
                    className={`mr-3 flex-shrink-0 h-6 w-6 ${
                      isActive ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-300'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex-shrink-0 flex bg-slate-800 p-4">
          <div className="flex items-center w-full">
            <div className="ml-3 w-full">
              <p className="text-sm font-medium text-white">Global Health Fund</p>
              <p className="text-xs text-slate-400">Impact Investor</p>
              <Link 
                to="/institution/login" 
                className="mt-2 flex items-center text-xs text-slate-400 hover:text-white transition-colors"
              >
                <LogOut className="w-3 h-3 mr-1" />
                Sign out
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:pl-64">
        <main className="flex-1">
            <div className="py-6">
                <Outlet />
            </div>
        </main>
      </div>
    </div>
  );
}

function HandshakeIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m2.5 2.5 14 14" />
        <path d="m5 17 2-2a1 1 0 1 0-3-3" />
      </svg>
    )
}
