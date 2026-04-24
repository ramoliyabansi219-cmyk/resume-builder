import { useCoverLetter } from "../../../contexts/CoverLetterContext";

export default function DetailsForm() {
  const { coverLetterData, updateTargetJob, updateRecipient } = useCoverLetter();
  const { targetJob, recipient } = coverLetterData;

  return (
    <div className="space-y-8 max-w-2xl pb-10">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Job & Recipient Details</h2>
        <p className="text-slate-400 mt-1 text-sm">Tell us about the job you are applying for.</p>
      </div>

      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <h3 className="text-lg font-semibold text-white mb-2">Target Job</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Job Title</label>
            <input
              type="text"
              value={targetJob.title}
              onChange={(e) => updateTargetJob("title", e.target.value)}
              placeholder="e.g. Senior Frontend Engineer"
              className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Company Name</label>
            <input
              type="text"
              value={targetJob.company}
              onChange={(e) => updateTargetJob("company", e.target.value)}
              placeholder="e.g. Google"
              className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Job Description / Requirements (Optional)</label>
            <textarea
              value={targetJob.description}
              onChange={(e) => updateTargetJob("description", e.target.value)}
              rows="4"
              placeholder="Paste the job description here so the AI can tailor your letter perfectly..."
              className="w-full px-4 py-3 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-y text-sm leading-relaxed"
            ></textarea>
          </div>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <h3 className="text-lg font-semibold text-white mb-2">Recipient Info</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Hiring Manager Name</label>
            <input
              type="text"
              value={recipient.name}
              onChange={(e) => updateRecipient("name", e.target.value)}
              placeholder="e.g. John Smith or Hiring Manager"
              className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Date</label>
            <input
              type="text"
              value={recipient.date}
              onChange={(e) => updateRecipient("date", e.target.value)}
              className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Company Address (Optional)</label>
            <textarea
              value={recipient.companyAddress}
              onChange={(e) => updateRecipient("companyAddress", e.target.value)}
              rows="2"
              placeholder="123 Tech Lane&#10;San Francisco, CA 94105"
              className="w-full px-4 py-2 bg-slate-900/80 border border-white/5 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-y text-sm"
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  );
}
