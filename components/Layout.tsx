import { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { 
  Home, 
  FileText, 
  Users, 
  Settings, 
  BarChart3, 
  Bell,
  Search,
  LogOut
} from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  userEmail: string;
  onLogout: () => void;
}

export function Layout({ children, userEmail, onLogout }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <svg width="140" height="50" viewBox="0 0 140 50" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g>
                <path d="M18 8C18 8 5 12 5 25C5 38 18 42 18 42" stroke="#008B8B" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M13 16C13 16 8 19 8 25C8 31 13 34 13 34" stroke="#1E90FF" strokeWidth="2" fill="none" strokeLinecap="round"/>
                <ellipse cx="22" cy="25" rx="7" ry="13" fill="#20B2AA" opacity="0.5"/>
              </g>
            </svg>
            <div>
              <div className="text-[#008B8B] text-xs">هيئة البيئة - أبوظبي</div>
              <div className="text-[#008B8B] text-xs">Environment Agency - Abu Dhabi</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00CED1] focus:border-transparent w-64"
              />
            </div>
            <button className="relative p-2 hover:bg-gray-100 rounded-lg">
              <Bell size={20} className="text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-sm text-gray-900">Administrator</div>
                <div className="text-xs text-gray-500">{userEmail}</div>
              </div>
              <div className="w-10 h-10 bg-[#00CED1] rounded-full flex items-center justify-center text-white">
                {userEmail.charAt(0).toUpperCase()}
              </div>
            </div>
            <Button
              onClick={onLogout}
              variant="outline"
              size="sm"
              className="border-gray-300 hover:bg-gray-50"
            >
              <LogOut size={16} className="mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-73px)]">
          <nav className="p-4 space-y-2">
            <button
              onClick={() => navigate('/dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                isActive('/dashboard')
                  ? 'text-white bg-[#00CED1]'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Home size={20} />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => navigate('/reports')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                isActive('/reports')
                  ? 'text-white bg-[#00CED1]'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <FileText size={20} />
              <span>Reports</span>
            </button>
            <button
              onClick={() => navigate('/analytics')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                isActive('/analytics')
                  ? 'text-white bg-[#00CED1]'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <BarChart3 size={20} />
              <span>Analytics</span>
            </button>
            <button
              onClick={() => navigate('/users')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                isActive('/users')
                  ? 'text-white bg-[#00CED1]'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Users size={20} />
              <span>Users</span>
            </button>
            <button
              onClick={() => navigate('/settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                isActive('/settings')
                  ? 'text-white bg-[#00CED1]'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Settings size={20} />
              <span>Settings</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
