import { useCoverLetter } from "../../../contexts/CoverLetterContext";
import { useResume } from "../../../contexts/ResumeContext";

export default function ModernCoverLetter() {
  const { coverLetterData } = useCoverLetter();
  const { resumeData } = useResume();
  const { recipient, content } = coverLetterData;
  const { personalInfo } = resumeData;

  const renderContent = () => {
    if (!content) return null;
    return content.split('\n').map((paragraph, i) => (
      <p key={i} className="mb-4 min-h-[1rem]">
        {paragraph}
      </p>
    ));
  };

  return (
    <div className="bg-[#ffffff] w-full h-full min-h-[29.7cm] p-12 text-[#334155] font-sans mx-auto flex flex-col">
      {/* Header matching the modern resume */}
      <header className="border-b-2 border-[#0f172a] pb-6 mb-10">
        <h1 className="text-4xl font-black uppercase tracking-tight text-[#0f172a]">
          {personalInfo.firstName} <span className="text-[#2563eb]">{personalInfo.lastName}</span>
        </h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm font-medium text-[#475569]">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && (
            <>
              <span className="text-[#cbd5e1]">•</span>
              <span>{personalInfo.phone}</span>
            </>
          )}
          {personalInfo.linkedin && (
            <>
              <span className="text-[#cbd5e1]">•</span>
              <span className="text-[#2563eb]">{personalInfo.linkedin}</span>
            </>
          )}
        </div>
      </header>

      {/* Recipient Details */}
      <div className="mb-10 text-sm font-medium text-[#0f172a]">
        <div className="mb-4 text-[#64748b]">{recipient.date}</div>
        <div>{recipient.name}</div>
        {recipient.companyAddress && (
          <div className="whitespace-pre-line text-[#475569]">{recipient.companyAddress}</div>
        )}
      </div>

      {/* Letter Body */}
      <div className="text-sm leading-loose text-justify flex-1">
        {renderContent()}
      </div>
    </div>
  );
}
