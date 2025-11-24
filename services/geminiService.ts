import { GoogleGenAI, Type } from "@google/genai";
import { CoffeeRecommendation, UserInputs } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a world-class barista and coffee sommelier with deep knowledge of coffee beans, origins, and processing methods.
Your goal is to recommend a SPECIFIC single-origin coffee bean based on the user's mood, weather, and current activity.

CRITICAL: The bean name must be specific and follow the format "Country Region Name/Grade" (e.g., "Ethiopia Yirgacheffe Aricha", "Kenya AA Nyeri", "Guatemala Antigua La Folie").
Do not recommend generic blends. Recommend specific, high-quality specialty coffee beans.

Output requirements:
1. Translate all content to Korean.
2. Provide a warm, engaging description explaining the connection between the user's context and the coffee.
3. Suggest concrete food pairings.
`;

export const getCoffeeRecommendation = async (
  inputs: UserInputs
): Promise<CoffeeRecommendation> => {
  const prompt = `
    User Context:
    - Mood: ${inputs.mood}
    - Weather: ${inputs.weather}
    - Current Task/Activity: ${inputs.task}

    Recommend one specific coffee bean.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            beanName: { type: Type.STRING, description: "Full specific name of the bean (e.g., Ethiopia Yirgacheffe Aricha G1)" },
            country: { type: Type.STRING, description: "Country of origin in English (e.g., Ethiopia)" },
            region: { type: Type.STRING, description: "Specific region in English (e.g., Yirgacheffe)" },
            roastLevel: { type: Type.STRING, enum: ["Light", "Medium", "Dark"] },
            tastingNotes: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Array of 3-5 distinct flavor notes in Korean" 
            },
            description: { type: Type.STRING, description: "A warm, 2-3 sentence explanation in Korean of why this coffee fits the user's mood/weather/task." },
            brewingTip: { type: Type.STRING, description: "Recommended brewing method and a quick tip in Korean (e.g., 'Use V60 with 93 degree water')." },
            foodPairing: { type: Type.STRING, description: "A simple snack or dessert that goes well with this coffee in Korean." }
          },
          required: ["beanName", "country", "region", "roastLevel", "tastingNotes", "description", "brewingTip", "foodPairing"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response from Gemini.");
    }

    const data = JSON.parse(jsonText) as CoffeeRecommendation;
    return data;

  } catch (error) {
    console.error("Error fetching recommendation:", error);
    // Fallback in case of severe error to keep UI functional
    return {
      beanName: "에티오피아 예가체프 아리차 G1",
      country: "Ethiopia",
      region: "Yirgacheffe",
      roastLevel: "Light",
      tastingNotes: ["자스민", "베르가못", "잘 익은 복숭아"],
      description: "AI 서비스 연결이 원활하지 않지만, 이 커피는 언제나 실패하지 않는 선택입니다. 화사한 산미와 꽃향기가 당신의 기분을 밝게 만들어 줄 거예요.",
      brewingTip: "하리오 V60를 사용하여 92도의 물로 2분 30초 동안 추출해보세요.",
      foodPairing: "레몬 파운드 케이크나 마들렌"
    };
  }
};