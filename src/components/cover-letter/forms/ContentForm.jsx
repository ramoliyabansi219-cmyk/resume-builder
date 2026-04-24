import { useCoverLetter } from "../../../contexts/CoverLetterContext";
import { useResume } from "../../../contexts/ResumeContext";
import { generateCoverLetter } from "../../../services/gemini";
import { useState } from "react";
import { FiZap } from "react-icons/fi";
import toast from "react-hot-toast";

export default function ContentForm() {
  const { coverLetterData, updateContent } = useCoverLetter();
  const { resumeData } = useResume();
  const { targetJob, content } = coverLetterData;
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!targetJob.title || !targetJob.company) {
      toast.error("Please enter a Job Title and Company in the Details tab first.");
      return;
    }

    setIsGenerating(true);
    const toastId = toast.loading("AI is writing your perfect cover letter...");
    try {
      const generatedLetter = await generateCoverLetter(resumeData, targetJob);
      updateContent(generatedLetter);
      toast.success("Cover letter generated!", { id: toastId });
    } catch (error) {
      toast.error(error.message, { id: toastId });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl h-full flex flex-col pb-6">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Letter Content</h2>
        <p className="text-slate-400 mt-1 text-sm">Write your letter or let the AI do the heavy lifting.</p>
      </div>

      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-purple-600/30 to-blue-600/30 hover:from-purple-600/50 hover:to-blue-600/50 border border-purple-500/30 text-white font-bold tracking-wide transition-all shadow-[0_0_20px_rgba(168,85,247,0.2)] disabled:opacity-50"
      >
        <FiZap className={`text-xl ${isGenerating ? 'animate-pulse text-purple-300' : 'text-purple-400'}`} />
        {isGenerating ? "Generating..." : "Generate with AI"}
      </button>

      <div className="flex-1 flex flex-col min-h-[400px]">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Letter Body</label>
        <textarea
          value={content}
          onChange={(e) => updateContent(e.target.value)}
          placeholder="Dear Hiring Manager,&#10;&#10;I am writing to express my interest in..."
          className="flex-1 w-full p-6 bg-slate-900/80 border border-white/10 rounded-2xl text-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none text-sm leading-loose font-serif shadow-inner"
        ></textarea>
      </div>
    </div>
  );
}
