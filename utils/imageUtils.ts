
export const fileToBase64 = (file: File): Promise<{base64: string, mimeType: string}> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const [mimeType, base64] = result.split(',');
      resolve({ base64, mimeType: mimeType.replace('data:', '').replace(';base64', '') });
    };
    reader.onerror = (error) => reject(error);
  });
};
