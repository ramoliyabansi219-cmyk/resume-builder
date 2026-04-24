import { createContext, useContext, useState, useEffect } from "react";

const CoverLetterContext = createContext();

export function useCoverLetter() {
  return useContext(CoverLetterContext);
}

const defaultCoverLetterState = {
  targetJob: {
    title: "",
    company: "",
    description: "",
  },
  recipient: {
    name: "Hiring Manager",
    companyAddress: "",
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  },
  content: "",
  template: "modern" // 'modern', 'classic'
};

export function CoverLetterProvider({ children }) {
  const [coverLetterData, setCoverLetterData] = useState(() => {
    const saved = localStorage.getItem("cover_letter_data");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved cover letter data");
      }
    }
    return defaultCoverLetterState;
  });

  useEffect(() => {
    localStorage.setItem("cover_letter_data", JSON.stringify(coverLetterData));
  }, [coverLetterData]);

  const updateTargetJob = (field, value) => {
    setCoverLetterData(prev => ({
      ...prev,
      targetJob: { ...prev.targetJob, [field]: value }
    }));
  };

  const updateRecipient = (field, value) => {
    setCoverLetterData(prev => ({
      ...prev,
      recipient: { ...prev.recipient, [field]: value }
    }));
  };

  const updateContent = (text) => {
    setCoverLetterData(prev => ({ ...prev, content: text }));
  };

  const setTemplate = (templateName) => {
    setCoverLetterData(prev => ({ ...prev, template: templateName }));
  };

  const value = {
    coverLetterData,
    setCoverLetterData,
    updateTargetJob,
    updateRecipient,
    updateContent,
    setTemplate
  };

  return (
    <CoverLetterContext.Provider value={value}>
      {children}
    </CoverLetterContext.Provider>
  );
}
