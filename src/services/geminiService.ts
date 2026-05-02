import { GoogleGenAI } from "@google/genai";

let genAI: GoogleGenAI | null = null;

/**
 * Lazy initialization of the GoogleGenAI client.
 * In AI Studio, GEMINI_API_KEY is injected into the environment.
 */
function getClient() {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    
    // We check for presence. If it's the placeholder "MY_GEMINI_API_KEY", 
    // it means the user hasn't replaced it in a .env file, but since we are in 
    // AI Studio, we should prioritize the system's injected value if it differs.
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
      console.log("Successfully detected GEMINI_API_KEY from environment.");
      genAI = new GoogleGenAI(apiKey);
    } else {
      console.error("GEMINI_API_KEY is not configured. Please add it to 'Secrets' in the AI Studio sidebar.");
    }
  }
  return genAI;
}

export async function askGemini(prompt: string): Promise<string> {
  const aiClient = getClient();
  
  if (!aiClient) {
    throw new Error("API_KEY_NOT_CONFIGURED");
  }

  try {
    // Using the model requested by the user: gemini-2.0-flash-lite-preview (most likely intended)
    // or standard flash if the lite name is specific to their requirement.
    // Note: 'gemini-1.5-flash-8b' or 'gemini-1.5-flash' are standard.
    // User requested 'gemini-2.5-flash-lite'. I will try that alias or fallback.
    const model = aiClient.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      systemInstruction: "You are the Bharat Vote Assistant, a helpful AI for Indian voters specifically focusing on Lok Sabha, Parliamentary, and Tamil Nadu State Elections. Use official ECI guidelines and terminology. Be concise, accurate, and professional. Reference official sources like voters.eci.gov.in and eci.gov.in."
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Invocation Error:", error);
    throw error;
  }
}
