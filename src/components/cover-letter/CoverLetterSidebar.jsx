import { FiTarget, FiEdit3 } from "react-icons/fi";

const navItems = [
  { id: "details", label: "Job Details", icon: <FiTarget /> },
  { id: "content", label: "Letter Body", icon: <FiEdit3 /> },
];

export default function CoverLetterSidebar({ activeTab, setActiveTab }) {
  return (
    <div className="w-20 md:w-24 border-r border-white/10 flex flex-col items-center py-6 gap-6 bg-slate-950/50">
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
          <span className="text-[10px] md:text-xs font-medium text-center leading-tight">{item.label}</span>
        </button>
      ))}
    </div>
  );
}
