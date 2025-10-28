import React, { useState } from 'react';
import { Hairstyle } from '../types';

interface GalleryProps {
  title: string;
  hairstyles: Hairstyle[];
  onSelectHairstyle: (hairstyle: Hairstyle) => void;
}

const Gallery: React.FC<GalleryProps> = ({ title, hairstyles, onSelectHairstyle }) => {
  const [filter, setFilter] = useState('all');

  const categories = ['all', ...Array.from(new Set(hairstyles.map(h => h.category)))];

  const filteredHairstyles = hairstyles.filter(h => filter === 'all' || h.category === filter);

  return (
    <div className="animate-fade-in">
      <h2 className="text-4xl font-bold text-center mb-4 text-white">{title}</h2>
      <p className="text-center text-gray-400 mb-8">Click on any hairstyle to virtually try it on.</p>

      <div className="flex justify-center flex-wrap gap-2 mb-8">
        {/* Fix: Explicitly type 'cat' as a string because it was being inferred as 'unknown'. */}
        {categories.map((cat: string) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 capitalize ${
              filter === cat ? 'bg-amber-500 text-gray-900' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {cat.replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filteredHairstyles.map(hairstyle => (
          <div 
            key={hairstyle.id} 
            className="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg"
            onClick={() => onSelectHairstyle(hairstyle)}
          >
            <img 
              src={hairstyle.src} 
              alt={hairstyle.alt} 
              className="w-full h-full object-cover aspect-[2/3] transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-lg font-bold">Try It On</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;