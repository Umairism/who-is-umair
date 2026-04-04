import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Hero: React.FC = () => {
  const [displayedTitle, setDisplayedTitle] = useState('');
  const { ref } = useScrollAnimation();

  useEffect(() => {
    let index = 0;
    const fullTitle = personalInfo.name;
    const interval = setInterval(() => {
      if (index <= fullTitle.length) {
        setDisplayedTitle(fullTitle.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center bg-gradient-dark py-20 pt-24 relative overflow-hidden">
      {/* Accent elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-teal-600/5 rounded-full blur-3xl"></div>
      
      <div className="container max-w-5xl mx-auto px-6 w-full relative z-10">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="inline-block px-4 py-2 bg-teal-500/20 border border-teal-400/30 rounded-full mb-4 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            <span className="text-teal-300 text-sm font-semibold">Welcome to my digital space</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight max-w-3xl mx-auto min-h-[1.2em] animate-slideInLeft" style={{ animationDelay: '0.3s' }}>
            {displayedTitle}<span className="animate-pulse">|</span>
          </h1>
          
          <p className="text-2xl md:text-2xl font-semibold bg-gradient-to-r from-teal-300 to-teal-100 bg-clip-text text-transparent leading-relaxed max-w-3xl mx-auto animate-slideInRight" style={{ animationDelay: '0.5s' }}>
            {personalInfo.title}
          </p>
          
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.7s' }}>
            {personalInfo.tagline}
          </p>
          
          <div className="pt-8 max-w-3xl mx-auto flex justify-center gap-4 flex-wrap animate-fadeInUp" style={{ animationDelay: '0.9s' }}>
            <a 
              href="#contact" 
              className="inline-block bg-teal-600 text-white px-8 py-4 rounded-lg hover:bg-teal-700 hover:shadow-lg hover:shadow-teal-600/50 transition-all duration-300 font-semibold text-lg group overflow-hidden relative"
            >
              <span className="relative z-10">Get In Touch</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform translate-x-full group-hover:translate-x-0 transition-all duration-500"></div>
            </a>
            <a 
              href="#work" 
              className="inline-block border-2 border-teal-400 text-teal-300 px-8 py-4 rounded-lg hover:bg-teal-500/10 hover:border-teal-300 transition-all duration-300 font-semibold text-lg"
            >
              View My Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
