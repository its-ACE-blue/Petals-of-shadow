
import { GoogleGenAI, Type } from "@google/genai";
import { PresentationData, ThemeId } from "./types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generatePresentation(prompt: string, theme: ThemeId): Promise<PresentationData> {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `You are Petals of Shadow, an elite presentation architect. 
      Create a high-impact, academically rigorous presentation for: "${prompt}".
      
      Requirements:
      1. Length: Aim for 10-20 slides for detail, but allow up to 160 if the topic requires immense depth.
      2. Content: Academic, sophisticated, and thoroughly researched. Avoid filler.
      3. Visual Strategy: Each slide must include a placeholder high-quality image URL from Unsplash. 
         Format: "https://images.unsplash.com/photo-[ID]?auto=format&fit=crop&q=80&w=1200" 
         Use keywords relevant to the slide content to find realistic photographic IDs or use placeholders like "https://source.unsplash.com/featured/?keyword" (note: source.unsplash is deprecated, use real unsplash photo IDs or consistent descriptive keywords in the prompt for the AI to "choose" from its internal knowledge of high-quality stock photography).
         Better yet, provide a highly descriptive 'imageSearchQuery' for each slide.
      4. Layouts: TITLE, CONTENT, TWO_COLUMN, SECTION_HEADER, CONCLUSION.
      
      Return ONLY a JSON object matching the PresentationData interface. Include an 'imageUrl' property for every slide using a valid-looking Unsplash URL or a specific descriptive search string if you can't provide a direct ID.`,
      config: {
        thinkingConfig: { thinkingBudget: 32768 },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            slides: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  content: { 
                    type: Type.ARRAY, 
                    items: { type: Type.STRING } 
                  },
                  layoutType: { 
                    type: Type.STRING, 
                    description: "One of: TITLE, CONTENT, TWO_COLUMN, SECTION_HEADER, CONCLUSION" 
                  },
                  imageUrl: { type: Type.STRING, description: "A relevant high-quality Unsplash image URL." },
                  sidebarText: { type: Type.STRING },
                  footer: { type: Type.STRING },
                  icon: { type: Type.STRING, description: "A relevant Lucide/Icon name like 'cpu', 'globe', 'book'." }
                },
                required: ["title", "content", "layoutType", "imageUrl"]
              }
            }
          },
          required: ["topic", "slides"]
        }
      }
    });

    try {
      const data = JSON.parse(response.text);
      // Ensure image URLs are valid-ish if AI hallucinations occur
      data.slides = data.slides.map((s: any) => ({
        ...s,
        imageUrl: s.imageUrl?.includes('unsplash') ? s.imageUrl : `https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200`
      }));
      return data as PresentationData;
    } catch (e) {
      console.error("Failed to parse Gemini response", e);
      throw new Error("Failed to craft your presentation. The AI was too deep in the shadows.");
    }
  }
}
