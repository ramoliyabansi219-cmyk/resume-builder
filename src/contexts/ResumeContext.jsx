import { createContext, useContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const ResumeContext = createContext();

export function useResume() {
  return useContext(ResumeContext);
}

const defaultResumeState = {
  personalInfo: {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "(555) 123-4567",
    address: "New York, NY",
    summary: "Passionate and results-driven professional with experience in building scalable web applications. Strong problem-solving skills and a team player.",
    github: "github.com/johndoe",
    linkedin: "linkedin.com/in/johndoe"
  },
  workExperience: [
    {
      id: uuidv4(),
      company: "Tech Corp",
      position: "Software Engineer",
      location: "San Francisco, CA",
      startDate: "2021-01",
      endDate: "Present",
      description: "- Developed and maintained scalable web applications using React and Node.js.\n- Improved application performance by 30% through code optimization.\n- Mentored junior developers and led code reviews."
    }
  ],
  education: [
    {
      id: uuidv4(),
      institution: "State University",
      degree: "Bachelor of Science",
      fieldOfStudy: "Computer Science",
      location: "New York, NY",
      startDate: "2016-09",
      endDate: "2020-05",
      description: "Graduated with Honors. Member of the Computer Science Club."
    }
  ],
  skills: [
    { id: uuidv4(), name: "JavaScript", level: "Expert" },
    { id: uuidv4(), name: "React", level: "Expert" },
    { id: uuidv4(), name: "Node.js", level: "Intermediate" },
    { id: uuidv4(), name: "TailwindCSS", level: "Expert" },
  ],
  projects: [
    {
      id: uuidv4(),
      name: "E-commerce Platform",
      link: "github.com/johndoe/ecommerce",
      description: "A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features secure payments and real-time inventory management."
    }
  ],
  certifications: [
    {
      id: uuidv4(),
      name: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      date: "2022-08"
    }
  ],
  hobbies: "Photography, Hiking, Open Source Contributions",
  template: "modern" // 'modern', 'classic'
};

export function ResumeProvider({ children }) {
  // Try to load from localStorage first, otherwise use default
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem("resume_data");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved resume data");
      }
    }
    return defaultResumeState;
  });

  // Automatically save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("resume_data", JSON.stringify(resumeData));
  }, [resumeData]);

  const updatePersonalInfo = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const updateSectionItem = (section, id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].map(item => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const addSectionItem = (section, initialData = {}) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], { id: uuidv4(), ...initialData }]
    }));
  };

  const removeSectionItem = (section, id) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id)
    }));
  };

  const updateHobbies = (text) => {
    setResumeData(prev => ({ ...prev, hobbies: text }));
  };

  const setTemplate = (templateName) => {
    setResumeData(prev => ({ ...prev, template: templateName }));
  };

  const value = {
    resumeData,
    setResumeData,
    updatePersonalInfo,
    updateSectionItem,
    addSectionItem,
    removeSectionItem,
    updateHobbies,
    setTemplate
  };

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
}
