import { GoogleGenAI, Type, Schema } from "@google/genai";
import { FormData, GeneratedMatrices } from "../types";

const RACI_SCHEMA: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      activity: { type: Type.STRING, description: "The BIM task or activity" },
      bimManager: { type: Type.STRING, description: "Role: R, A, C, or I" },
      projectManager: { type: Type.STRING, description: "Role: R, A, C, or I" },
      architect: { type: Type.STRING, description: "Role: R, A, C, or I" },
      structuralEng: { type: Type.STRING, description: "Role: R, A, C, or I" },
      mepEng: { type: Type.STRING, description: "Role: R, A, C, or I" },
      contractor: { type: Type.STRING, description: "Role: R, A, C, or I" },
      client: { type: Type.STRING, description: "Role: R, A, C, or I" },
    },
    required: ["activity", "bimManager", "projectManager", "architect", "structuralEng", "mepEng", "contractor", "client"],
  },
};

const OWNERSHIP_SCHEMA: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      modelElement: { type: Type.STRING, description: "e.g., Walls, HVAC, Columns" },
      disciplineOwner: { type: Type.STRING, description: "Who owns this element" },
      lodTarget: { type: Type.STRING, description: "LOD 100-500" },
      software: { type: Type.STRING, description: "Recommended software" },
      notes: { type: Type.STRING },
    },
    required: ["modelElement", "disciplineOwner", "lodTarget", "software"],
  },
};

const ZONE_SCHEMA: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      levelOrZone: { type: Type.STRING, description: "e.g., Ground Floor, Podium, Facade" },
      primaryDiscipline: { type: Type.STRING, description: "Primary responsible discipline" },
      coordinationLead: { type: Type.STRING, description: "Who leads coordination here" },
      specialRequirements: { type: Type.STRING },
    },
    required: ["levelOrZone", "primaryDiscipline", "coordinationLead"],
  },
};

const MAIN_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    projectName: { type: Type.STRING },
    summary: { type: Type.STRING, description: "A brief executive summary of the BIM strategy." },
    raciMatrix: RACI_SCHEMA,
    modelOwnership: OWNERSHIP_SCHEMA,
    zoneResponsibility: ZONE_SCHEMA,
  },
  required: ["projectName", "raciMatrix", "modelOwnership", "zoneResponsibility", "summary"],
};

export const generateBIMMatrices = async (data: FormData): Promise<GeneratedMatrices> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Act as a Senior BIM Manager and ISO 19650 Expert.
    Generate a comprehensive BIM Responsibility Matrix for a construction project with the following details:
    
    Project Name: ${data.projectName}
    Project Type: ${data.projectType}
    Team Size: ${data.teamSize}
    Contract Type: ${data.contractType}
    Output Language: ${data.language}

    Requirements:
    1. RACI Matrix: Define roles (R=Responsible, A=Accountable, C=Consulted, I=Informed) for at least 10 key BIM execution tasks (e.g., BEP creation, Model Federation, Clash Detection, Data Security).
    2. Model Ownership: Define who owns specific model elements (Architecture, Structure, MEP, Site) and the target LOD (Level of Development) appropriate for the contract type.
    3. Level/Zone Responsibility: Break down the project into logical zones or levels typical for a ${data.projectType} project and assign coordination leads.
    
    The output must be strictly in the defined JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: MAIN_SCHEMA,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as GeneratedMatrices;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
