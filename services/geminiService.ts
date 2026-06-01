
import { GoogleGenAI } from "@google/genai";
import { AdAngle, AdConfiguration, AspectRatio } from "../types";

// Always use the API key directly from process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateJewelleryAd = async (
  base64Image: string,
  config: AdConfiguration,
  targetAngle: AdAngle
): Promise<string> => {
  const model = 'gemini-2.5-flash-image';
  
  const modelPrompt = config.withModel 
    ? "Generate a professional, high-end jewellery advertisement featuring a beautiful model wearing this specific piece. The lighting should be soft and cinematic, highlighting the jewelry's sparkle. The model should look elegant and sophisticated."
    : "Generate a professional, high-end jewellery advertisement featuring this piece in a luxury setting. Use premium backgrounds like marble, velvet, or silk. The focus should be entirely on the intricate details and brilliance of the jewellery.";

  const angleInstruction = {
    [AdAngle.FRONT]: "A perfect frontal view focusing on the symmetry and main gemstone.",
    [AdAngle.SIDE]: "A profile shot showcasing the depth and side craftsmanship.",
    [AdAngle.MACRO]: "An extreme close-up shot showing the fine details of the metal and the clarity of the gems.",
    [AdAngle.TOP_DOWN]: "A flat-lay perspective on a clean, textured luxury surface.",
    [AdAngle.LIFESTYLE]: "A lifestyle shot capturing the piece in a natural, elegant context.",
    [AdAngle.STYLIZED]: "A creative, artistic composition with dynamic lighting and shadows."
  }[targetAngle];

  const aspectValue = config.randomAspectRatio 
    ? ["1:1", "3:4", "4:3", "9:16", "16:9"][Math.floor(Math.random() * 5)]
    : config.aspectRatio === AspectRatio.SQUARE ? "1:1" : 
      config.aspectRatio === AspectRatio.PORTRAIT ? "3:4" : 
      config.aspectRatio === AspectRatio.STORY ? "9:16" : "16:9";

  const aspectInstruction = config.randomAspectRatio 
    ? "Choose a random professional commercial aspect ratio (1:1, 4:5, 9:16, or 16:9) that best suits this specific artistic composition."
    : `The output should be in ${config.aspectRatio} aspect ratio for ${config.platform} ads.`;
  
  const fullPrompt = `
    TASK: Convert the provided jewelry image into a commercial-grade ad.
    PRODUCT: The jewelry in the uploaded photo.
    ANGLE: ${angleInstruction}
    STYLE: ${modelPrompt}
    PLATFORM: ${config.platform}
    ASPECT RATIO: ${aspectInstruction}
    ADDITIONAL INFO: ${config.additionalPrompt || 'None'}
    
    IMPORTANT: Maintain the exact design and features of the jewelry from the source image. Do not change its fundamental structure.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1] || base64Image,
              mimeType: 'image/png',
            },
          },
          {
            text: fullPrompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectValue as any
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data returned from Gemini");
  } catch (error) {
    console.error("Gemini Ad Generation Error:", error);
    throw error;
  }
};
