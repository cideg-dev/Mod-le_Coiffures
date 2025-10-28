
import React from 'react';
import { View } from '../types';

interface HeroProps {
  setView: (view: View) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <div className="text-center">
      <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-4">
        Discover Your Next Look
      </h1>
      <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-8">
        Explore our curated collections of hairstyles and use our AI-powered tool to virtually try them on. Your perfect style awaits.
      </p>
      <div className="flex justify-center items-center gap-4 flex-wrap">
        <button 
          onClick={() => setView('try-on')}
          className="bg-amber-500 text-gray-900 font-bold py-3 px-8 rounded-full hover:bg-amber-400 transition-transform duration-300 transform hover:scale-105"
        >
          Try a Hairstyle
        </button>
        <button 
          onClick={() => setView('men')}
          className="border-2 border-amber-500 text-amber-500 font-bold py-3 px-8 rounded-full hover:bg-amber-500 hover:text-gray-900 transition-colors duration-300"
        >
          Explore Galleries
        </button>
      </div>
    </div>
  );
};

export default Hero;
