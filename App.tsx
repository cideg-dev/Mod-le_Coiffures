
import React, { useState } from 'react';
import { View, Hairstyle } from './types';
import { MENS_HAIRSTYLES, WOMENS_HAIRSTYLES, BRAIDS_HAIRSTYLES } from './constants';
import Header from './components/Header';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import TryOn from './components/TryOn';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [selectedHairstyle, setSelectedHairstyle] = useState<Hairstyle | null>(null);

  const handleSelectHairstyle = (hairstyle: Hairstyle) => {
    setSelectedHairstyle(hairstyle);
    setView('try-on');
  };

  const renderView = () => {
    switch (view) {
      case 'home':
        return <Hero setView={setView} />;
      case 'men':
        return <Gallery title="Men's Styles" hairstyles={MENS_HAIRSTYLES} onSelectHairstyle={handleSelectHairstyle} />;
      case 'women':
        return <Gallery title="Women's Styles" hairstyles={WOMENS_HAIRSTYLES} onSelectHairstyle={handleSelectHairstyle} />;
      case 'braids':
        return <Gallery title="Extraordinary Braids" hairstyles={BRAIDS_HAIRSTYLES} onSelectHairstyle={handleSelectHairstyle} />;
      case 'try-on':
        return <TryOn selectedHairstyle={selectedHairstyle} />;
      case 'contact':
        return <ContactForm />;
      default:
        return <Hero setView={setView} />;
    }
  };

  return (
    <div className="bg-gray-900 text-gray-200 min-h-screen flex flex-col">
      <Header setView={setView} currentView={view} />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-16">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
