import React from 'react';
import { personalInfo } from '../data/content';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-900 py-20 pt-24">
      <div className="container max-w-5xl mx-auto px-6 w-full">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-5xl font-bold text-white leading-tight max-w-3xl mx-auto">
            {personalInfo.name}
          </h1>
          <p className="text-2xl md:text-2xl font-semibold text-gray-300 leading-relaxed max-w-3xl mx-auto">
            {personalInfo.title}
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {personalInfo.tagline}
          </p>
          <div className="pt-8 max-w-3xl mx-auto">
            <a 
              href="#contact" 
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition duration-300 font-semibold shadow-sm text-lg"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
