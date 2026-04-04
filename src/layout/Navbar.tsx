import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Map section IDs to their position in the scroll layout (Hero=0, About=1, etc)
  const sectionIndexMap: Record<string, number> = {
    hero: 0,
    about: 1,
    skills: 2,
    philosophy: 3,
    projects: 4,
    contact: 5,
    footer: 6,
  };

  const scrollToSection = (id: string) => {
    const sectionIndex = sectionIndexMap[id];
    if (sectionIndex !== undefined) {
      const scrollPosition = sectionIndex * window.innerHeight;
      window.scrollTo({ top: scrollPosition, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-gradient-to-b from-gray-900/98 to-gray-900/80 border-b border-teal-500/20 z-[9999] shadow-lg backdrop-blur-md transition-all duration-300">
      <div className="container max-w-6xl w-full">
        <div className="flex items-center justify-between h-16 mx-auto px-4 md:px-10">
          {/* Logo */}
          <h1 className="text-lg font-bold text-white mx-auto md:mx-0 transition-all duration-300 hover:scale-105">
            <button 
              onClick={() => scrollToSection('hero')}
              className="relative inline-block text-white group
               after:content-[''] after:absolute after:left-1/2 md:after:left-0 after:bottom-0
               after:h-[2.5px] after:w-0 after:bg-gradient-to-r after:from-teal-400 after:to-teal-600
               after:transition-all after:duration-300
               after:-translate-x-1/2 md:after:translate-x-0
               hover:after:w-full cursor-pointer bg-none border-none"
            >
              <span className="bg-gradient-to-r from-teal-300 to-teal-100 bg-clip-text text-transparent group-hover:from-teal-200 group-hover:to-teal-50 transition-all duration-300">
                Umair Hakeem
              </span>
            </button>
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <button 
                key={link.id}
                onClick={() => scrollToSection(link.id)} 
                className="text-gray-300 hover:text-teal-300 relative inline-block after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-1 after:bg-gradient-to-r after:from-teal-400 after:to-teal-600 after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 transition-colors duration-300 font-medium"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile Hamburger Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden absolute right-4 flex flex-col justify-center items-center w-10 h-10 space-y-1.5 z-50 transition-all duration-300"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-teal-300 transition-all duration-300 transform ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-teal-300 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-teal-300 transition-all duration-300 transform ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu - Vertical */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col items-center space-y-4 py-6 bg-gray-800/50 border-t border-teal-500/20 backdrop-blur-sm">
            {navLinks.map((link) => (
              <button 
                key={link.id}
                onClick={() => scrollToSection(link.id)} 
                className="text-gray-300 hover:text-teal-300 transition-all duration-300 w-full text-center py-2 font-medium hover:bg-teal-500/10 rounded-lg"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
