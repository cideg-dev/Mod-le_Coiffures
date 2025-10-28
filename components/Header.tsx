
import React from 'react';
import { View } from '../types';

interface HeaderProps {
  setView: (view: View) => void;
  currentView: View;
}

const NavLink: React.FC<{
  view: View;
  currentView: View;
  setView: (view: View) => void;
  children: React.ReactNode;
}> = ({ view, currentView, setView, children }) => {
  const isActive = currentView === view;
  const classes = `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
    isActive
      ? 'bg-amber-500 text-gray-900'
      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
  }`;
  return (
    <button onClick={() => setView(view)} className={classes}>
      {children}
    </button>
  );
};


const Header: React.FC<HeaderProps> = ({ setView, currentView }) => {
  return (
    <header className="bg-gray-800 shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button onClick={() => setView('home')} className="text-white font-serif text-2xl font-bold">
              Salon Gemini
            </button>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink view="home" currentView={currentView} setView={setView}>Home</NavLink>
              <NavLink view="men" currentView={currentView} setView={setView}>Men</NavLink>
              <NavLink view="women" currentView={currentView} setView={setView}>Women</NavLink>
              <NavLink view="braids" currentView={currentView} setView={setView}>Braids</NavLink>
              <NavLink view="try-on" currentView={currentView} setView={setView}>Try On</NavLink>
              <NavLink view="contact" currentView={currentView} setView={setView}>Contact</NavLink>
            </div>
          </div>
          {/* Mobile menu button can be added here if needed */}
        </div>
      </nav>
    </header>
  );
};

export default Header;
