import { useState } from "react";
import FormSidebar from "../components/builder/FormSidebar";
import PersonalInfoForm from "../components/builder/forms/PersonalInfoForm";
import ExperienceForm from "../components/builder/forms/ExperienceForm";
import EducationForm from "../components/builder/forms/EducationForm";
import SkillsForm from "../components/builder/forms/SkillsForm";
import ProjectsForm from "../components/builder/forms/ProjectsForm";
import ResumePreview from "../components/builder/ResumePreview";
import { ResumeProvider } from "../contexts/ResumeContext";

export default function Builder() {
  const [activeTab, setActiveTab] = useState("personal");

  const renderForm = () => {
    switch (activeTab) {
      case "personal": return <PersonalInfoForm />;
      case "experience": return <ExperienceForm />;
      case "education": return <EducationForm />;
      case "skills": return <SkillsForm />;
      case "projects": return <ProjectsForm />;
      default: return <PersonalInfoForm />;
    }
  };

  return (
    <ResumeProvider>
      <div className="flex flex-col md:flex-row h-[calc(100vh-7rem)] overflow-hidden">
        {/* Left Panel: Forms & Sidebar */}
        <div className="w-full md:w-[45%] flex border-r border-white/10 bg-slate-950/80 backdrop-blur-md">
          {/* Sidebar Navigation */}
          <FormSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          
          {/* Active Form Container */}
          <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
            {renderForm()}
          </div>
        </div>

        {/* Right Panel: Live Preview */}
        <div className="w-full md:w-[55%] bg-slate-900 overflow-y-auto p-4 sm:p-8 flex justify-center">
          <div className="w-full max-w-[21cm] shadow-2xl">
            <ResumePreview />
          </div>
        </div>
      </div>
    </ResumeProvider>
  );
}
