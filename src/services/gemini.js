import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI with the API key from environment variables
// Added fallback directly here to ensure it works even if .env is not loaded properly yet.
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "AIzaSyB_AtGzb0k-uyQNrGCs5EM0smbY220welw";

const genAI = new GoogleGenerativeAI(API_KEY);

// Fallback to 'gemini-2.5-flash' which is the standard available model
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

/**
 * Generate bullet points for a specific job title and role
 * @param {string} position - The job title
 * @param {string} company - The company name
 * @returns {Promise<string>} - The generated bullet points
 */
export async function generateExperienceBullets(position, company) {
  try {
    if (!API_KEY) throw new Error("API Key is missing.");
    
    const prompt = `Act as an expert resume writer. I am applying for a ${position} role at ${company}. 
    Write 3 professional, impactful resume bullet points for this role. 
    Use strong action verbs and focus on achievements and metrics where possible.
    Format the response strictly as a bulleted list using the '-' character. 
    Do not include any introductory or concluding text, just the bullet points.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini AI Error:", error);
    throw new Error("Failed to generate content: " + (error.message || "Unknown error"));
  }
}

/**
 * Generate a professional summary based on provided personal info and experience
 * @param {Object} resumeData - The current state of the resume
 * @returns {Promise<string>} - The generated summary
 */
export async function generateSummary(resumeData) {
  try {
    if (!API_KEY) throw new Error("API Key is missing.");

    const { personalInfo, workExperience, skills } = resumeData;
    const recentJob = workExperience?.[0]?.position || "Professional";
    const skillList = skills?.map(s => s.name).join(", ") || "";

    const prompt = `Act as an expert resume writer. Write a highly professional and concise resume summary (3-4 sentences max) for someone with the following profile:
    Recent Role: ${recentJob}
    Key Skills: ${skillList || "Not specified"}
    
    The summary should highlight their expertise and value proposition. Do not use generic buzzwords. Be direct and impactful.
    Do not include any introductory or concluding text, just the summary paragraph.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini AI Full Error:", error);
    throw new Error("Failed to generate summary: " + (error.message || "Unknown error"));
  }
}

/**
 * Perfect the entire resume text content
 * @param {Object} resumeData - The current state of the resume
 * @returns {Promise<Object>} - The updated resume data
 */
export async function perfectEntireResume(resumeData) {
  try {
    if (!API_KEY) throw new Error("API Key is missing.");

    // We use a structured JSON schema to ensure Gemini returns exactly what we need
    const jsonModel = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });

    const prompt = `Act as a top-tier executive resume writer. Your task is to take the provided raw resume data and perfect ALL the text descriptions (summary, work experience descriptions, project descriptions).
    
    RULES:
    1. DO NOT change the actual facts, dates, names, or IDs.
    2. Elevate the tone to be highly professional, impactful, and action-oriented.
    3. Ensure all bullet points use strong action verbs and are formatted nicely.
    4. Return the EXACT SAME JSON structure provided below, but with the updated 'summary' (inside personalInfo) and 'description' fields (inside workExperience, education, projects).
    5. Return ONLY valid JSON matching the structure.
    
    RAW DATA:
    ${JSON.stringify(resumeData, null, 2)}`;

    const result = await jsonModel.generateContent(prompt);
    const responseText = await result.response.text();
    
    const perfectedData = JSON.parse(responseText);
    return perfectedData;
  } catch (error) {
    console.error("Gemini AI Perfect Resume Error:", error);
    throw new Error("Failed to perfect resume: " + (error.message || "Unknown error"));
  }
}

/**
 * Generate a highly tailored cover letter based on resume and job details
 * @param {Object} resumeData - The user's resume data
 * @param {Object} jobDetails - The target job details
 * @returns {Promise<string>} - The generated cover letter content
 */
export async function generateCoverLetter(resumeData, jobDetails) {
  try {
    if (!API_KEY) throw new Error("API Key is missing.");

    const prompt = `Act as an expert career coach and executive writer. Write a compelling, highly professional cover letter for the following job application:
    
    Target Job Title: ${jobDetails.title || "Not specified"}
    Target Company: ${jobDetails.company || "Not specified"}
    Job Description / Requirements: ${jobDetails.description || "Not specified"}
    
    Applicant's Name: ${resumeData.personalInfo?.firstName || ""} ${resumeData.personalInfo?.lastName || ""}
    Applicant's Current/Recent Role: ${resumeData.workExperience?.[0]?.position || "Professional"}
    Applicant's Skills: ${resumeData.skills?.map(s => s.name).join(", ") || "Not specified"}
    Applicant's Professional Summary: ${resumeData.personalInfo?.summary || "Not specified"}
    
    INSTRUCTIONS:
    1. Write a 3-4 paragraph cover letter.
    2. DO NOT include the sender/recipient address block or the date at the top (I will format that separately).
    3. Start directly with the salutation (e.g., "Dear Hiring Manager,").
    4. Seamlessly connect the Applicant's specific skills and experience to the Target Job Description.
    5. Be persuasive, confident, and professional. Avoid overly generic buzzwords.
    6. End with a professional sign-off (e.g., "Sincerely, [Applicant Name]").
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini AI Cover Letter Error:", error);
    throw new Error("Failed to generate cover letter: " + (error.message || "Unknown error"));
  }
}
