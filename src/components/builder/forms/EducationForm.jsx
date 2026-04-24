import { useResume } from "../../../contexts/ResumeContext";
import { FiPlus, FiTrash2 } from "react-icons/fi";

export default function EducationForm() {
  const { resumeData, addSectionItem, removeSectionItem, updateSectionItem } = useResume();
  const { education } = resumeData;

  const handleAdd = () => {
    addSectionItem("education", {
      institution: "", degree: "", fieldOfStudy: "", startDate: "", endDate: "", description: ""
    });
  };

  const handleChange = (id, field, value) => {
    updateSectionItem("education", id, field, value);
  };

  return (
    <div className="space-y-8 max-w-2xl pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Education</h2>
          <p className="text-slate-400 mt-1 text-sm">Add your educational background.</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors"
        >
          <FiPlus /> Add Education
        </button>
      </div>

      {education.length === 0 && (
        <div className="text-center py-10 glass-panel rounded-2xl border-dashed border-2">
          <p className="text-slate-500">No education added yet.</p>
        </div>
      )}

      {education.map((edu, index) => (
        <div key={edu.id} className="glass-panel p-6 rounded-2xl relative group">
          <button
            onClick={() => removeSectionItem("education", edu.id)}
            className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
            title="Remove"
          >
            <FiTrash2 className="h-5 w-5" />
          </button>
          
          <h3 className="text-lg font-semibold text-white mb-4">Institution {index + 1}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">School / University</label>
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => handleChange(edu.id, "institution", e.target.value)}
                className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Degree</label>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => handleChange(edu.id, "degree", e.target.value)}
                placeholder="e.g. B.S."
                className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Field of Study</label>
              <input
                type="text"
                value={edu.fieldOfStudy}
                onChange={(e) => handleChange(edu.id, "fieldOfStudy", e.target.value)}
                placeholder="e.g. Computer Science"
                className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Start Date</label>
              <input
                type="month"
                value={edu.startDate}
                onChange={(e) => handleChange(edu.id, "startDate", e.target.value)}
                className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all [color-scheme:dark]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">End Date</label>
              <input
                type="text"
                value={edu.endDate}
                onChange={(e) => handleChange(edu.id, "endDate", e.target.value)}
                placeholder="e.g. Present or YYYY-MM"
                className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
