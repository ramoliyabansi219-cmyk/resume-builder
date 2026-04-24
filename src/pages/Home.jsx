import { Link } from "react-router-dom";
import { FiArrowRight, FiCheckCircle, FiStar, FiZap, FiShield } from "react-icons/fi";

export default function Home() {
  return (
    <div className="flex flex-col relative w-full">
      {/* Animated Background Elements */}
      <div className="absolute top-0 -left-40 w-96 h-96 bg-blue-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob z-0"></div>
      <div className="absolute top-40 -right-40 w-96 h-96 bg-purple-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000 z-0"></div>
      <div className="absolute -bottom-40 left-20 w-96 h-96 bg-cyan-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000 z-0"></div>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-20 pb-32">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 border-blue-500/30 text-blue-400 text-sm font-medium">
          <FiStar className="h-4 w-4" />
          <span>The next generation of resume building</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-5xl mx-auto leading-tight">
          Craft your dream career with <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent text-glow">
            AI Precision
          </span>
        </h1>
        
        <p className="mt-8 text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Create, customize, and export stunning resumes designed to land you your dream job. Powered by intelligent algorithms and beautiful, ATS-friendly templates.
        </p>
        
        <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center">
          <Link
            to="/signup"
            className="px-8 py-4 bg-white text-slate-950 rounded-xl font-bold shadow-xl shadow-white/10 hover:shadow-white/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group"
          >
            Start Building Free 
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/login"
            className="px-8 py-4 glass-card text-white rounded-xl font-semibold hover:bg-white/10 transition-all flex items-center justify-center"
          >
            View Templates
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white">Why professionals choose us</h2>
          <p className="text-slate-400 mt-4 text-lg">Everything you need to stand out from the crowd.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<FiZap className="h-7 w-7 text-cyan-400" />}
            title="AI Content Generation" 
            description="Stuck on what to write? Let our Gemini-powered AI generate professional, impactful bullet points for your experience." 
            delay="0"
          />
          <FeatureCard 
            icon={<FiStar className="h-7 w-7 text-purple-400" />}
            title="Premium Templates" 
            description="Choose from a curated collection of modern, beautifully designed templates that pass ATS scans with flying colors." 
            delay="100"
          />
          <FeatureCard 
            icon={<FiShield className="h-7 w-7 text-blue-400" />}
            title="Secure Cloud Storage" 
            description="Your data is encrypted and securely stored. Access, edit, and export your resumes from any device, anywhere." 
            delay="200"
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }) {
  return (
    <div 
      className="p-8 glass-card rounded-3xl hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="h-14 w-14 bg-slate-900/80 rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:border-white/20 transition-colors shadow-inner">
        {icon}
      </div>
      <h3 className="text-2xl font-semibold text-white mb-4">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
