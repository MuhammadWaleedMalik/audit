import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User as UserIcon, LayoutDashboard } from 'lucide-react';

function Header() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-md relative z-50">
      <div className="w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center">
              <div className="text-3xl font-bold">
                <span className="text-[#1e3a5f]">C</span>
                <span className="text-[#4a9fd8]">i</span>
                <span className="text-[#1e3a5f]">G</span>
              </div>
              <div className="ml-2 text-xs text-gray-600">
                <div className="font-semibold">Careers in Group</div>
                <div className="text-[10px]">Inspiring Careers | Empowering Change</div>
              </div>
            </Link>

            <div className="flex-1 flex justify-center">
              <div className="text-right">
                <div className="text-sm font-medium text-gray-700">Find Your Path</div>
                <div className="text-lg font-bold text-[#1e3a5f]">Build Your Future</div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/signup"
                    className="inline-block px-4 py-2 bg-[#0066cc] text-white text-sm font-medium rounded-full hover:bg-[#0052a3] transition-colors cursor-pointer text-center"
                  >
                    Register
                  </Link>
                  <Link
                    to="/login"
                    className="inline-block px-4 py-2 bg-[#0099cc] text-white text-sm font-medium rounded-full hover:bg-[#0077aa] transition-colors cursor-pointer text-center"
                  >
                    Log In
                  </Link>
                </>
              ) : (
                <>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="flex items-center space-x-1 px-4 py-2 bg-orange-600 text-white text-sm font-medium rounded-full hover:bg-orange-700 transition-colors"
                    >
                      <LayoutDashboard size={16} />
                      <span>Admin</span>
                    </Link>
                  )}
                  <div className="flex items-center space-x-2 px-3 py-2 bg-slate-100 rounded-full text-slate-700">
                    <UserIcon size={16} />
                    <span className="text-sm font-medium hidden sm:inline">
                      {user?.name}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                    title="Logout"
                  >
                    <LogOut size={20} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <nav className="bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center space-x-12 py-3">
              <Link
                to="/jobs"
                className="inline-block text-gray-700 hover:text-[#0066cc] font-medium text-sm transition-colors cursor-pointer"
              >
                Explore Jobs
              </Link>
              <Link
                to="/employer"
                className="inline-block text-gray-700 hover:text-[#0066cc] font-medium text-sm transition-colors cursor-pointer"
              >
                Employer Hub
              </Link>
              <Link
                to="/advice"
                className="inline-block text-gray-700 hover:text-[#0066cc] font-medium text-sm transition-colors cursor-pointer"
              >
                Career Advice
              </Link>
              <Link
                to="/about"
                className="inline-block text-gray-700 hover:text-[#0066cc] font-medium text-sm transition-colors cursor-pointer"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="inline-block text-gray-700 hover:text-[#0066cc] font-medium text-sm transition-colors cursor-pointer"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
