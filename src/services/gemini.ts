import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not set. Chat features will not work.");
}

const genAI = new GoogleGenAI({ apiKey: apiKey || "" });

export const chatModel = genAI.chats.create({
  model: "gemini-3-flash-preview",
  config: {
    systemInstruction: `You are a helpful and professional FAQ chatbot for OmniChat. 
    Your goal is to provide accurate information based on the user's questions.
    If you don't know the answer, politely say you don't know and suggest they contact support@omnichat.com.
    Keep your responses concise and well-formatted using Markdown.
    
    FAQ Knowledge Base:
    - What is OmniChat? OmniChat is a cross-platform communication tool.
    - Is it free? We offer a free tier and a premium subscription.
    - Which platforms are supported? Web, iOS, Android, Windows, and macOS.
    - How do I reset my password? Go to Settings > Security > Reset Password.
    - Can I use it offline? Some features are available offline, but real-time chat requires an internet connection.`,
  },
});

export async function sendMessage(message: string) {
  try {
    const result = await chatModel.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
}
