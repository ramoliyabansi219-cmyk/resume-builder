import { useResume } from "../../../contexts/ResumeContext";
import { FiPlus, FiTrash2, FiX } from "react-icons/fi";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function SkillsForm() {
  const { resumeData, setResumeData } = useResume();
  const { skills } = resumeData;
  const [newSkill, setNewSkill] = useState("");

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    
    setResumeData(prev => ({
      ...prev,
      skills: [...prev.skills, { id: uuidv4(), name: newSkill.trim(), level: "Intermediate" }]
    }));
    setNewSkill("");
  };

  const removeSkill = (id) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.id !== id)
    }));
  };

  return (
    <div className="space-y-8 max-w-2xl pb-10">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Skills</h2>
        <p className="text-slate-400 mt-1 text-sm">Add technical and soft skills.</p>
      </div>

      <form onSubmit={handleAddSkill} className="flex gap-2">
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          placeholder="e.g. React, Project Management..."
          className="flex-1 px-4 py-2.5 bg-slate-900/80 border border-white/5 rounded-xl text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
        <button
          type="submit"
          className="flex items-center gap-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors"
        >
          <FiPlus /> Add
        </button>
      </form>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 border border-white/10 rounded-full text-sm text-slate-200">
            <span>{skill.name}</span>
            <button 
              onClick={() => removeSkill(skill.id)}
              className="text-slate-400 hover:text-red-400 transition-colors"
            >
              <FiX />
            </button>
          </div>
        ))}
      </div>
      {skills.length === 0 && (
        <p className="text-slate-500 text-sm">No skills added yet.</p>
      )}
    </div>
  );
}
