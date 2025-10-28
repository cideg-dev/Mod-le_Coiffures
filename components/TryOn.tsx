import React, { useState, useCallback } from 'react';
import { Hairstyle } from '../types';
import { generateHairstyle, editImage } from '../services/geminiService';
import { fileToBase64 } from '../utils/imageUtils';

interface TryOnProps {
  selectedHairstyle: Hairstyle | null;
}

const ImagePlaceholder: React.FC<{ onFileSelect: (file: File) => void, children?: React.ReactNode, hasImage: boolean }> = ({ onFileSelect, children, hasImage }) => (
    <div className={`relative w-full aspect-square md:aspect-[3/4] rounded-lg border-2 border-dashed flex flex-col justify-center items-center text-center p-4 transition-colors duration-300 ${hasImage ? 'border-gray-600' : 'border-gray-500 hover:border-amber-500 bg-gray-800'}`}>
        {children}
        <input 
            type="file" 
            accept="image/*"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={(e) => e.target.files && e.target.files[0] && onFileSelect(e.target.files[0])}
        />
    </div>
);


const TryOn: React.FC<TryOnProps> = ({ selectedHairstyle }) => {
  const [userImage, setUserImage] = useState<{ url: string; base64: string; mimeType: string; } | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('Apply the hairstyle from the example image to the person in my photo, blending it naturally.');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [editPrompt, setEditPrompt] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const handleFileSelect = useCallback((file: File) => {
    fileToBase64(file).then(({ base64, mimeType }) => {
      setUserImage({ url: URL.createObjectURL(file), base64, mimeType });
    }).catch(err => {
      console.error(err);
      setError("Failed to read the image file.");
    });
  }, []);

  const handleSubmit = async () => {
    if (!userImage || !selectedHairstyle) {
      setError("Please upload your photo and select a hairstyle first.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const resultBase64 = await generateHairstyle(userImage.base64, userImage.mimeType, selectedHairstyle.src, prompt);
      setGeneratedImage(`data:image/png;base64,${resultBase64}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleEditSubmit = async () => {
    if (!generatedImage || !editPrompt) {
      setError("There's no generated image to edit or the prompt is empty.");
      return;
    }
    setIsEditing(true);
    setError(null);

    const [header, base64Data] = generatedImage.split(',');
    if (!header || !base64Data) {
        setError("Invalid generated image format.");
        setIsEditing(false);
        return;
    }
    const mimeType = header.replace('data:', '').replace(';base64', '');

    try {
      const resultBase64 = await editImage(base64Data, mimeType, editPrompt);
      setGeneratedImage(`data:image/png;base64,${resultBase64}`);
      setEditPrompt('');
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred during editing.");
    } finally {
      setIsEditing(false);
    }
  };


  if (!selectedHairstyle) {
    return (
        <div className="text-center p-8 bg-gray-800 rounded-lg">
            <h2 className="text-3xl font-bold mb-4">Virtual Try-On</h2>
            <p className="text-gray-400">Please select a hairstyle from one of our galleries to begin.</p>
        </div>
    );
  }

  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-bold text-center text-white">Virtual Try-On</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* User Image */}
        <div className="space-y-4">
            <h3 className="text-xl font-semibold text-center">1. Your Photo</h3>
            <ImagePlaceholder onFileSelect={handleFileSelect} hasImage={!!userImage}>
                {userImage ? (
                    <img src={userImage.url} alt="User upload" className="w-full h-full object-cover rounded-lg"/>
                ) : (
                    <div className="text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <p className="mt-2">Click to upload</p>
                    </div>
                )}
            </ImagePlaceholder>
        </div>

        {/* Selected Style */}
        <div className="space-y-4">
            <h3 className="text-xl font-semibold text-center">2. Selected Style</h3>
             <div className="w-full aspect-square md:aspect-[3/4] rounded-lg overflow-hidden">
                <img src={selectedHairstyle.src} alt={selectedHairstyle.alt} className="w-full h-full object-cover"/>
            </div>
        </div>

        {/* Generated Image */}
        <div className="space-y-4">
             <h3 className="text-xl font-semibold text-center">3. Your New Look</h3>
             <div className="w-full aspect-square md:aspect-[3/4] rounded-lg bg-gray-800 border-2 border-gray-600 flex justify-center items-center relative">
                {/* Image always in the background if it exists */}
                {generatedImage && <img src={generatedImage} alt="Generated hairstyle" className="w-full h-full object-cover rounded-lg"/>}
                
                {/* Placeholder text if no image */}
                {!generatedImage && !isLoading && !error && <p className="text-gray-400 p-4">Your AI-generated hairstyle will appear here.</p>}
                
                {/* Error message as overlay */}
                {error && !isLoading && !isEditing && (
                    <div className="absolute inset-0 bg-gray-900 bg-opacity-80 flex justify-center items-center rounded-lg z-20">
                        <p className="text-red-400 p-4 text-center">{error}</p>
                    </div>
                )}
                
                {/* Loading spinner as overlay */}
                {(isLoading || isEditing) && 
                    <div className="absolute inset-0 bg-gray-900 bg-opacity-80 flex flex-col justify-center items-center rounded-lg z-10 transition-opacity duration-300">
                        <div className="text-white text-lg font-semibold">{isEditing ? 'Applying Edit...' : 'Generating Style...'}</div>
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500 mx-auto mt-4"></div>
                    </div>
                }
             </div>
        </div>

      </div>

      <div className="space-y-4 max-w-2xl mx-auto">
          <label htmlFor="prompt" className="block text-xl font-semibold text-center">4. Edit the Prompt (Optional)</label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
            rows={3}
          />
      </div>

       <div className="text-center">
            <button
                onClick={handleSubmit}
                disabled={isLoading || !userImage}
                className="bg-amber-500 text-gray-900 font-bold py-4 px-10 rounded-full text-lg hover:bg-amber-400 transition-all duration-300 transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100"
            >
                {isLoading ? 'Generating...' : 'Generate My Style'}
            </button>
        </div>

        {generatedImage && !isLoading && (
            <div className="mt-12 pt-8 border-t border-gray-700 animate-fade-in">
                <div className="space-y-4 max-w-2xl mx-auto">
                <h3 className="text-2xl font-semibold text-center text-white">5. Edit Your New Look</h3>
                <p className="text-center text-gray-400">Not quite perfect? Use a prompt or select a filter to make changes.</p>
                
                <textarea
                    id="edit-prompt"
                    placeholder="e.g., Add a retro filter, change the background to a beach..."
                    value={editPrompt}
                    onChange={(e) => setEditPrompt(e.target.value)}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
                    rows={2}
                />

                <div className="flex justify-center flex-wrap gap-3 pt-2">
                    <button onClick={() => setEditPrompt('Apply a vintage filter')} className="bg-gray-600 text-white px-4 py-2 rounded-full text-sm hover:bg-gray-500 transition">Vintage</button>
                    <button onClick={() => setEditPrompt('Convert to black and white')} className="bg-gray-600 text-white px-4 py-2 rounded-full text-sm hover:bg-gray-500 transition">Black & White</button>
                    <button onClick={() => setEditPrompt('Apply a sepia tone')} className="bg-gray-600 text-white px-4 py-2 rounded-full text-sm hover:bg-gray-500 transition">Sepia</button>
                </div>
                </div>

                <div className="text-center mt-6">
                <button
                    onClick={handleEditSubmit}
                    disabled={isEditing || !editPrompt}
                    className="bg-purple-600 text-white font-bold py-3 px-8 rounded-full text-md hover:bg-purple-500 transition-all duration-300 transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100"
                >
                    {isEditing ? 'Applying...' : 'Apply Edit'}
                </button>
                </div>
            </div>
        )}
    </div>
  );
};

export default TryOn;