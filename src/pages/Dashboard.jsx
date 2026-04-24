import { useAuth } from "../contexts/AuthContext";
import { Link } from "react-router-dom";
import { FiPlus, FiFileText, FiEdit3, FiMoreVertical } from "react-icons/fi";

export default function Dashboard() {
  const { currentUser } = useAuth();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Dashboard</h1>
          <p className="text-slate-400 mt-2 text-lg">Welcome back, {currentUser?.email}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 glass-panel rounded-lg text-sm text-slate-300 font-medium">
            <span className="text-blue-400 mr-2 font-bold">1</span> Resume Active
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Create New Resume Card */}
        <Link to="/builder" className="group block h-full">
          <div className="glass-panel border-dashed border-2 border-slate-700 hover:border-blue-500 rounded-3xl h-72 flex flex-col items-center justify-center transition-all duration-300 hover:bg-white/5 hover:-translate-y-1">
            <div className="h-16 w-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all">
              <FiPlus className="h-8 w-8 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-white">Create Resume</h3>
            <p className="text-sm text-slate-400 mt-2 text-center px-4">Start from scratch with AI</p>
          </div>
        </Link>

        {/* Create New Cover Letter Card */}
        <Link to="/cover-letter" className="group block h-full">
          <div className="glass-panel border-dashed border-2 border-slate-700 hover:border-purple-500 rounded-3xl h-72 flex flex-col items-center justify-center transition-all duration-300 hover:bg-white/5 hover:-translate-y-1">
            <div className="h-16 w-16 bg-purple-500/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all">
              <FiFileText className="h-8 w-8 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-white">Cover Letter</h3>
            <p className="text-sm text-slate-400 mt-2 text-center px-4">AI generates it perfectly</p>
          </div>
        </Link>

        {/* Placeholder for existing resumes */}
        <div className="glass-card rounded-3xl h-72 flex flex-col p-6 hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
          {/* subtle gradient glow inside card */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/20 rounded-full filter blur-[50px] group-hover:bg-purple-500/30 transition-colors"></div>
          
          <div className="flex-1 relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/5">
                <FiFileText className="h-6 w-6 text-purple-400" />
              </div>
              <button className="text-slate-500 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5">
                <FiMoreVertical className="h-5 w-5" />
              </button>
            </div>
            <h3 className="text-xl font-semibold text-white">Senior Fullstack</h3>
            <p className="text-sm text-slate-400 mt-2">Software Engineering Template</p>
          </div>
          
          <div className="pt-4 border-t border-white/10 flex justify-between items-center relative z-10">
            <span className="text-xs font-medium px-3 py-1 bg-green-500/10 text-green-400 rounded-full border border-green-500/20">Updated 2d ago</span>
            <button className="text-sm font-semibold text-white hover:text-blue-400 transition-colors flex items-center gap-1">
              <FiEdit3 className="h-4 w-4" /> Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
