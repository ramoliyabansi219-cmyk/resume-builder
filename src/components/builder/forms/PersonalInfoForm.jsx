import { useResume } from "../../../contexts/ResumeContext";
import { generateSummary } from "../../../services/gemini";
import { useState } from "react";
import { FiZap } from "react-icons/fi";
import toast from "react-hot-toast";

export default function PersonalInfoForm() {
  const { resumeData, updatePersonalInfo } = useResume();
  const { personalInfo } = resumeData;
  const [isGenerating, setIsGenerating] = useState(false);

  const handleChange = (e) => {
    updatePersonalInfo(e.target.name, e.target.value);
  };

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    const toastId = toast.loading("Generating professional summary...");
    try {
      const generated = await generateSummary(resumeData);
      updatePersonalInfo("summary", generated);
      toast.success("Summary generated successfully!", { id: toastId });
    } catch (error) {
      toast.error(error.message, { id: toastId });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Personal Details</h2>
        <p className="text-slate-400 mt-1 text-sm">Get started with the basic information.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">First Name</label>
          <input
            type="text"
            name="firstName"
            value={personalInfo.firstName}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-slate-900/50 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={personalInfo.lastName}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-slate-900/50 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Email</label>
          <input
            type="email"
            name="email"
            value={personalInfo.email}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-slate-900/50 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Phone</label>
          <input
            type="tel"
            name="phone"
            value={personalInfo.phone}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-slate-900/50 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-1 md:col-span-2">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Address / Location</label>
          <input
            type="text"
            name="address"
            value={personalInfo.address}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-slate-900/50 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">LinkedIn (Optional)</label>
          <input
            type="text"
            name="linkedin"
            value={personalInfo.linkedin || ""}
            onChange={handleChange}
            placeholder="linkedin.com/in/..."
            className="w-full px-4 py-2.5 bg-slate-900/50 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">GitHub / Portfolio (Optional)</label>
          <input
            type="text"
            name="github"
            value={personalInfo.github || ""}
            onChange={handleChange}
            placeholder="github.com/..."
            className="w-full px-4 py-2.5 bg-slate-900/50 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="space-y-2 pt-4 border-t border-white/10">
        <div className="flex justify-between items-end">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Professional Summary</label>
          <button
            type="button"
            onClick={handleGenerateSummary}
            disabled={isGenerating}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 rounded-lg text-xs font-semibold border border-purple-500/30 transition-colors disabled:opacity-50"
          >
            <FiZap /> {isGenerating ? "Generating..." : "AI Enhance"}
          </button>
        </div>
        <textarea
          name="summary"
          value={personalInfo.summary}
          onChange={handleChange}
          rows="4"
          className="w-full px-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none leading-relaxed"
          placeholder="Briefly describe your professional background and goals..."
        ></textarea>
      </div>
    </div>
  );
}
