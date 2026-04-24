import { useResume } from "../../../contexts/ResumeContext";
import { FiPlus, FiTrash2 } from "react-icons/fi";

export default function ProjectsForm() {
  const { resumeData, addSectionItem, removeSectionItem, updateSectionItem } = useResume();
  const { projects } = resumeData;

  const handleAdd = () => {
    addSectionItem("projects", {
      name: "", link: "", description: ""
    });
  };

  const handleChange = (id, field, value) => {
    updateSectionItem("projects", id, field, value);
  };

  return (
    <div className="space-y-8 max-w-2xl pb-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Projects</h2>
          <p className="text-slate-400 mt-1 text-sm">Add notable projects you've worked on.</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors"
        >
          <FiPlus /> Add Project
        </button>
      </div>

      {projects?.length === 0 && (
        <div className="text-center py-10 glass-panel rounded-2xl border-dashed border-2">
          <p className="text-slate-500">No projects added yet.</p>
        </div>
      )}

      {projects?.map((proj, index) => (
        <div key={proj.id} className="glass-panel p-6 rounded-2xl relative group">
          <button
            onClick={() => removeSectionItem("projects", proj.id)}
            className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
            title="Remove"
          >
            <FiTrash2 className="h-5 w-5" />
          </button>
          
          <h3 className="text-lg font-semibold text-white mb-4">Project {index + 1}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Project Name</label>
              <input
                type="text"
                value={proj.name}
                onChange={(e) => handleChange(proj.id, "name", e.target.value)}
                className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Link (Optional)</label>
              <input
                type="text"
                value={proj.link}
                onChange={(e) => handleChange(proj.id, "link", e.target.value)}
                placeholder="github.com/..."
                className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Description</label>
              <textarea
                value={proj.description}
                onChange={(e) => handleChange(proj.id, "description", e.target.value)}
                rows="3"
                className="w-full px-4 py-3 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-y leading-relaxed text-sm"
              ></textarea>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
