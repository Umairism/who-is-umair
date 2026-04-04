import React from 'react';
import { about, currentFocus } from '../data/content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About: React.FC = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-20 bg-gradient-dark relative">
      <div className="absolute left-0 top-1/2 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl -z-0"></div>
      
      <div className="container max-w-5xl mx-auto px-6 w-full relative z-10">
        <div 
          ref={headerRef}
          className={`mb-12 transition-all duration-700 ${headerVisible ? 'animate-slideInLeft' : 'opacity-0'}`}
          style={{ animationDelay: '0.1s' }}
        >
          <span className="inline-block text-teal-300 font-semibold text-sm uppercase tracking-wide mb-2">About</span>
          <h2 className="text-4xl font-bold text-white mb-2">Get to know me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-teal-300"></div>
        </div>

        <div ref={contentRef} className={`space-y-8 ${contentVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          <p className="text-lg text-gray-300 leading-relaxed text-center max-w-4xl mx-auto hover:text-white transition-colors duration-300">
            {about.description}
          </p>
          <p className="text-lg text-gray-300 leading-relaxed text-center max-w-4xl mx-auto hover:text-white transition-colors duration-300">
            {about.approach}
          </p>
          
          <div className="pt-8">
            <h3 className="text-2xl font-semibold text-white mb-8 text-center">Current Focus</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {currentFocus.map((focus, index) => (
                <div 
                  key={index}
                  className={`p-8 rounded-lg bg-gray-800/50 border border-teal-500/30 hover:border-teal-500/60 transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/10 backdrop-blur-sm group cursor-pointer ${
                    contentVisible ? 'animate-popOut' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${0.4 + index * 0.15}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0 group-hover:bg-teal-300 transition-colors duration-300"></div>
                    <p className="text-base text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300">{focus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
