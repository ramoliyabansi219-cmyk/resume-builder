import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyB_AtGzb0k-uyQNrGCs5EM0smbY220welw";
const genAI = new GoogleGenerativeAI(API_KEY);

async function run() {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
    const data = await response.json();
    console.log("Available models:");
    data.models.forEach(m => {
        console.log(`- ${m.name} (Methods: ${m.supportedGenerationMethods.join(', ')})`);
    });
  } catch (e) {
    console.error("Error fetching models:", e);
  }
}

run();
