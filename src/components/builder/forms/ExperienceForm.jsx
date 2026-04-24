import { useResume } from "../../../contexts/ResumeContext";
import { generateExperienceBullets } from "../../../services/gemini";
import { useState } from "react";
import { FiPlus, FiTrash2, FiZap } from "react-icons/fi";
import toast from "react-hot-toast";

export default function ExperienceForm() {
  const { resumeData, addSectionItem, removeSectionItem, updateSectionItem } = useResume();
  const { workExperience } = resumeData;
  const [generatingId, setGeneratingId] = useState(null);

  const handleAdd = () => {
    addSectionItem("workExperience", {
      company: "", position: "", location: "", startDate: "", endDate: "", description: ""
    });
  };

  const handleChange = (id, field, value) => {
    updateSectionItem("workExperience", id, field, value);
  };

  const handleGenerateBullets = async (id, position, company) => {
    if (!position || !company) {
      toast.error("Please enter both Position and Company names first.");
      return;
    }
    setGeneratingId(id);
    const toastId = toast.loading("Generating AI bullet points...");
    try {
      const generated = await generateExperienceBullets(position, company);
      handleChange(id, "description", generated);
      toast.success("Bullets generated successfully!", { id: toastId });
    } catch (error) {
      toast.error(error.message, { id: toastId });
    } finally {
      setGeneratingId(null);
    }
  };

  return (
    <div className="space-y-8 max-w-2xl pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Work Experience</h2>
          <p className="text-slate-400 mt-1 text-sm">Add your relevant experience.</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors"
        >
          <FiPlus /> Add Role
        </button>
      </div>

      {workExperience.length === 0 && (
        <div className="text-center py-10 glass-panel rounded-2xl border-dashed border-2">
          <p className="text-slate-500">No experience added yet.</p>
        </div>
      )}

      {workExperience.map((exp, index) => (
        <div key={exp.id} className="glass-panel p-6 rounded-2xl relative group">
          <button
            onClick={() => removeSectionItem("workExperience", exp.id)}
            className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
            title="Remove"
          >
            <FiTrash2 className="h-5 w-5" />
          </button>
          
          <h3 className="text-lg font-semibold text-white mb-4">Role {index + 1}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Job Title</label>
              <input
                type="text"
                value={exp.position}
                onChange={(e) => handleChange(exp.id, "position", e.target.value)}
                placeholder="e.g. Software Engineer"
                className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Company</label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => handleChange(exp.id, "company", e.target.value)}
                placeholder="e.g. Google"
                className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Start Date</label>
              <input
                type="month"
                value={exp.startDate}
                onChange={(e) => handleChange(exp.id, "startDate", e.target.value)}
                className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all [color-scheme:dark]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">End Date</label>
              <input
                type="text"
                value={exp.endDate}
                onChange={(e) => handleChange(exp.id, "endDate", e.target.value)}
                placeholder="e.g. Present or YYYY-MM"
                className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-1 md:col-span-2 mt-2">
              <div className="flex justify-between items-end mb-2">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Description</label>
                <button
                  onClick={() => handleGenerateBullets(exp.id, exp.position, exp.company)}
                  disabled={generatingId === exp.id}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600/20 text-cyan-400 hover:bg-cyan-600/30 rounded-lg text-xs font-semibold border border-cyan-500/30 transition-colors disabled:opacity-50"
                >
                  <FiZap /> {generatingId === exp.id ? "Writing..." : "AI Generate Bullets"}
                </button>
              </div>
              <textarea
                value={exp.description}
                onChange={(e) => handleChange(exp.id, "description", e.target.value)}
                rows="5"
                placeholder="- Built amazing things&#10;- Led a team of 5"
                className="w-full px-4 py-3 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-y leading-relaxed font-mono text-sm"
              ></textarea>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
