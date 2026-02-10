import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false); // Close menu after clicking
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-gray-900 border-b z-50 shadow-sm border-gray-800">
      <div className="container max-w-6xl w-full">
        <div className="flex items-center justify-between h-16 mx-auto px-4 md:px-10">
          {/* Logo - centered on mobile, left-aligned on desktop */}
          <h1 className="text-xl font-bold text-white mx-auto md:mx-0">
            <a href="#" className="relative inline-block text-white
             after:content-[''] after:absolute after:left-1/2 md:after:left-0 after:bottom-0
             after:h-[2.5px] after:w-0 after:bg-blue-600
             after:transition-all after:duration-300
             after:-translate-x-1/2 md:after:translate-x-0
             hover:after:w-full
             hover:after:p-1/2">
              Muhammad Umair Hakeem (Major:- Computer Science)
            </a>
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <button onClick={() => scrollToSection('about')} className="text-gray-400 relative inline-block after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-1 after:bg-blue-600 after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100">About</button>
            <button onClick={() => scrollToSection('skills')} className="text-gray-400 relative inline-block after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-1 after:bg-blue-600 after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100">Skills</button>
            <button onClick={() => scrollToSection('work')} className="text-gray-400 relative inline-block after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-1 after:bg-blue-600 after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100">Work</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-400 relative inline-block after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-1 after:bg-blue-600 after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100">Contact</button>
          </div>

          {/* Mobile Hamburger Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden absolute right-4 flex flex-col justify-center items-center w-10 h-10 space-y-1.5 z-50"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-gray-400 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-gray-400 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-gray-400 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu - Vertical */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-64' : 'max-h-0'}`}>
          <div className="flex flex-col items-center space-y-4 py-6 bg-gray-900">
            <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-blue-600 transition duration-300 w-full text-center py-2">About</button>
            <button onClick={() => scrollToSection('skills')} className="text-gray-400 hover:text-blue-600 transition duration-300 w-full text-center py-2">Skills</button>
            <button onClick={() => scrollToSection('work')} className="text-gray-400 hover:text-blue-600 transition duration-300 w-full text-center py-2">Work</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-blue-600 transition duration-300 w-full text-center py-2">Contact</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
