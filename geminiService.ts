
import { GoogleGenAI } from "@google/genai";

// Always initialize GoogleGenAI with a named parameter for apiKey.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBlogSummary = async (content: string) => {
  try {
    // Use gemini-3-flash-preview for text summarization tasks.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize the following blog post content into a professional two-sentence excerpt: ${content}`,
    });
    // Correctly access the .text property from the response.
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate summary.";
  }
};

export const researchTopic = async (topic: string) => {
  try {
    // Use Google Search grounding for recent facts and trends.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide 5 interesting facts and current trends about ${topic} to include in a blog post.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    
    let resultText = response.text || "";
    // Extract and list website URLs from grounding chunks as required.
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    if (sources.length > 0) {
      resultText += "\n\nSources:\n";
      sources.forEach((chunk: any) => {
        if (chunk.web?.uri) {
          resultText += `- ${chunk.web.title || chunk.web.uri}: ${chunk.web.uri}\n`;
        }
      });
    }
    
    return resultText;
  } catch (error) {
    console.error("Research Error:", error);
    return "Could not perform search research.";
  }
};
