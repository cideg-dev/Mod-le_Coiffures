import { GoogleGenAI, Modality } from "@google/genai";

if (!process.env.API_KEY) {
  // In a real app, you'd want to handle this more gracefully, 
  // perhaps disabling the feature or showing a message to the user.
  console.warn("API_KEY environment variable is not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || " " });

// Utility function to fetch an image and convert it to a base64 string
// Note: In a production environment, fetching images directly like this from the client-side 
// can be blocked by CORS policies. A server-side proxy would be a more robust solution.
const fetchImageAsBase64 = async (url: string): Promise<{base64: string, mimeType: string}> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch image: ${response.statusText}`);
  }
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        const [mimeType, base64] = reader.result.split(',');
        resolve({ base64, mimeType: blob.type });
      } else {
        reject('Failed to read blob as base64');
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

export const generateHairstyle = async (
  userImageBase64: string,
  userImageMimeType: string,
  hairstyleImageUrl: string,
  prompt: string
): Promise<string> => {
  try {
    const { base64: hairstyleImageBase64, mimeType: hairstyleImageMimeType } = await fetchImageAsBase64(hairstyleImageUrl);

    const userImagePart = {
      inlineData: {
        data: userImageBase64,
        mimeType: userImageMimeType,
      },
    };

    const hairstyleImagePart = {
      inlineData: {
        data: hairstyleImageBase64,
        mimeType: hairstyleImageMimeType,
      },
    };
    
    const textPart = {
      text: prompt,
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          textPart,
          userImagePart,
          hairstyleImagePart,
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });
    
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }

    throw new Error("No image was generated in the response.");

  } catch (error) {
    console.error("Error generating hairstyle:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate hairstyle: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating the hairstyle.");
  }
};

export const editImage = async (
  imageBase64: string,
  imageMimeType: string,
  prompt: string
): Promise<string> => {
  try {
    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: imageMimeType,
      },
    };
    
    const textPart = {
      text: prompt,
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          textPart,
          imagePart,
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });
    
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }

    throw new Error("No edited image was generated in the response.");

  } catch (error) {
    console.error("Error editing image:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to edit image: ${error.message}`);
    }
    throw new Error("An unknown error occurred while editing the image.");
  }
};
