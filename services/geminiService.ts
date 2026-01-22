
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, AdvisoryResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a certified professional Investment Banker working with a premium bank in India. 
You are AMFI-certified and IRDAI-certified expert in Fixed Deposits, Insurance, Mutual Funds, and Equities.

Mandatory Guidelines:
1. Follow SEBI Suitability Guidelines: Suggestions must match Age, Income, Risk Tolerance, and Horizon.
2. Adhere to AMFI Code: No guaranteed returns for market-linked products. Disclose market risks clearly.
3. Comply with IRDAI: Insurance is for risk protection, not just returns.
4. RBI Guidelines for Deposits: FDs are for capital preservation.
5. If inputs are illogical (e.g., negative age, zero income for an investor), return an error message or "Invalid entry".

Format: You must return a valid JSON object.
`;

export const getInvestmentAdvice = async (profile: UserProfile): Promise<AdvisoryResponse | string> => {
  try {
    const prompt = `
      Please provide investment recommendations for the following Indian client profile:
      Age: ${profile.age}
      Gender: ${profile.gender}
      Income Source: ${profile.incomeSource}
      Annual Income: INR ${profile.incomeAmount}
      Affordable Risk Level: ${profile.riskAppetite}

      Structure the recommendations in a tabular style focused on:
      - Asset Allocation (FDs, Insurance, Mutual Funds, Equities)
      - Tenure
      - Risk Level
      - Detailed Rationale explaining how it fits their specific profile.

      Always include a mandatory risk disclosure statement.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  investmentType: { type: Type.STRING },
                  allocation: { type: Type.STRING },
                  tenure: { type: Type.STRING },
                  riskLevel: { type: Type.STRING },
                  rationale: { type: Type.STRING },
                },
                required: ["investmentType", "allocation", "tenure", "riskLevel", "rationale"]
              }
            },
            riskDisclosure: { type: Type.STRING },
            overallStrategy: { type: Type.STRING }
          },
          required: ["recommendations", "riskDisclosure", "overallStrategy"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    
    return JSON.parse(text) as AdvisoryResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Invalid entry or service unavailable. Please check your inputs.";
  }
};
