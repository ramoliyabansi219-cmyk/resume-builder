import { FiUser, FiBriefcase, FiBook, FiStar, FiCode, FiZap } from "react-icons/fi";
import { useResume } from "../../contexts/ResumeContext";
import { perfectEntireResume } from "../../services/gemini";
import toast from "react-hot-toast";
import { useState } from "react";

const navItems = [
  { id: "personal", label: "Personal", icon: <FiUser /> },
  { id: "experience", label: "Experience", icon: <FiBriefcase /> },
  { id: "education", label: "Education", icon: <FiBook /> },
  { id: "skills", label: "Skills", icon: <FiStar /> },
  { id: "projects", label: "Projects", icon: <FiCode /> },
];

export default function FormSidebar({ activeTab, setActiveTab }) {
  const { resumeData, setResumeData } = useResume();
  const [isPerfecting, setIsPerfecting] = useState(false);

  const handlePerfectResume = async () => {
    setIsPerfecting(true);
    const toastId = toast.loading("AI is perfecting your entire resume...");
    try {
      const perfectedData = await perfectEntireResume(resumeData);
      setResumeData(perfectedData);
      toast.success("Resume perfected successfully!", { id: toastId });
    } catch (error) {
      toast.error(error.message, { id: toastId });
    } finally {
      setIsPerfecting(false);
    }
  };

  return (
    <div className="w-20 md:w-24 border-r border-white/10 flex flex-col items-center py-6 gap-2 bg-slate-950/50 justify-between">
      <div className="flex flex-col gap-6 items-center w-full">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all w-16 md:w-20 ${
              activeTab === item.id 
                ? "bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]" 
                : "text-slate-500 hover:bg-white/5 hover:text-slate-300"
            }`}
          >
            <div className="text-xl">{item.icon}</div>
            <span className="text-[10px] md:text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="px-2 w-full mt-8">
        <button
          onClick={handlePerfectResume}
          disabled={isPerfecting}
          title="Perfect entire resume with AI"
          className="flex flex-col items-center justify-center gap-1 p-3 w-full rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 hover:from-purple-600/40 hover:to-blue-600/40 border border-purple-500/30 text-purple-400 hover:text-white transition-all shadow-[0_0_15px_rgba(168,85,247,0.15)] disabled:opacity-50"
        >
          <FiZap className={`text-xl ${isPerfecting ? 'animate-pulse' : ''}`} />
          <span className="text-[10px] font-bold text-center leading-tight">
            {isPerfecting ? "Perfecting..." : "Perfect"}
          </span>
        </button>
      </div>
    </div>
  );
}
