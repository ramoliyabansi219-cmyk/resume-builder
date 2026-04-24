import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Toaster } from "react-hot-toast";

export default function Layout() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30">
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#1e293b',
            color: '#f8fafc',
            border: '1px solid rgba(255,255,255,0.1)',
          },
        }}
      />
      
      {/* Floating Glass Navbar */}
      <nav className="fixed top-0 w-full z-50 px-4 py-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto glass-card rounded-2xl px-6 py-3 flex justify-between items-center transition-all duration-300">
          <div className="flex shrink-0 items-center">
            <Link to="/" className="text-2xl font-extrabold tracking-tight flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all">
                <span className="text-white text-lg leading-none">R</span>
              </div>
              <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent group-hover:text-white transition-colors">
                ResumeForge
              </span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-6">
            {currentUser ? (
              <>
                <Link to="/dashboard" className="text-slate-300 hover:text-white font-medium transition-colors">
                  Dashboard
                </Link>
                <button 
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 text-slate-300 hover:text-white font-medium transition-all"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-300 hover:text-white font-medium transition-colors">
                  Sign In
                </Link>
                <Link to="/signup" className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content Area - Add top padding to account for fixed navbar */}
      <main className="pt-28 pb-16 min-h-screen relative overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}
