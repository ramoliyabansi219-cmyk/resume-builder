import { useState } from "react";
import CoverLetterSidebar from "../components/cover-letter/CoverLetterSidebar";
import DetailsForm from "../components/cover-letter/forms/DetailsForm";
import ContentForm from "../components/cover-letter/forms/ContentForm";
import CoverLetterPreview from "../components/cover-letter/CoverLetterPreview";
import { CoverLetterProvider } from "../contexts/CoverLetterContext";
import { ResumeProvider } from "../contexts/ResumeContext";

export default function CoverLetterBuilder() {
  const [activeTab, setActiveTab] = useState("details");

  const renderForm = () => {
    switch (activeTab) {
      case "details": return <DetailsForm />;
      case "content": return <ContentForm />;
      default: return <DetailsForm />;
    }
  };

  return (
    // We wrap in both providers because the Cover Letter needs access to the Resume data
    <ResumeProvider>
      <CoverLetterProvider>
        <div className="flex flex-col md:flex-row h-[calc(100vh-7rem)] overflow-hidden">
          {/* Left Panel: Forms & Sidebar */}
          <div className="w-full md:w-[45%] flex border-r border-white/10 bg-slate-950/80 backdrop-blur-md">
            <CoverLetterSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
              {renderForm()}
            </div>
          </div>

          {/* Right Panel: Live Preview */}
          <div className="w-full md:w-[55%] bg-slate-900 overflow-y-auto p-4 sm:p-8 flex justify-center">
            <div className="w-full max-w-[21cm] shadow-2xl">
              <CoverLetterPreview />
            </div>
          </div>
        </div>
      </CoverLetterProvider>
    </ResumeProvider>
  );
}
