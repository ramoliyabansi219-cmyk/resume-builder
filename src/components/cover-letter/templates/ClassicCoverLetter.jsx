import { useCoverLetter } from "../../../contexts/CoverLetterContext";
import { useResume } from "../../../contexts/ResumeContext";

export default function ClassicCoverLetter() {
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
    <div className="bg-[#ffffff] w-full h-full min-h-[29.7cm] p-16 text-[#000000] font-serif mx-auto flex flex-col">
      {/* Classic Business Header */}
      <header className="text-center border-b-2 border-[#000000] pb-6 mb-12">
        <h1 className="text-3xl font-bold uppercase tracking-widest text-[#000000]">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <div className="flex flex-wrap justify-center gap-x-3 mt-2 text-sm text-[#000000]">
          {personalInfo.address && <span>{personalInfo.address}</span>}
          {personalInfo.phone && (
            <>
              <span className="font-bold">•</span>
              <span>{personalInfo.phone}</span>
            </>
          )}
          {personalInfo.email && (
            <>
              <span className="font-bold">•</span>
              <span>{personalInfo.email}</span>
            </>
          )}
          {personalInfo.linkedin && (
            <>
              <span className="font-bold">•</span>
              <span>{personalInfo.linkedin}</span>
            </>
          )}
        </div>
      </header>

      {/* Recipient Details */}
      <div className="mb-10 text-sm">
        <div className="mb-6">{recipient.date}</div>
        <div className="font-bold">{recipient.name}</div>
        {recipient.companyAddress && (
          <div className="whitespace-pre-line">{recipient.companyAddress}</div>
        )}
      </div>

      {/* Letter Body */}
      <div className="text-sm leading-relaxed text-justify flex-1">
        {renderContent()}
      </div>
    </div>
  );
}
