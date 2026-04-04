import React from 'react';
import { philosophy } from '../data/content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Philosophy: React.FC = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: beliefRef, isVisible: beliefVisible } = useScrollAnimation();
  const { ref: mindsetRef, isVisible: mindsetVisible } = useScrollAnimation();

  return (
    <section className="py-20 bg-gradient-dark relative">
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl -z-0"></div>
      
      <div className="container max-w-5xl mx-auto px-6 w-full relative z-10">
        <div 
          ref={headerRef}
          className={`mb-12 ${headerVisible ? 'animate-slideInRight' : 'opacity-0'}`}
          style={{ animationDelay: '0.1s' }}
        >
          <span className="inline-block text-teal-300 font-semibold text-sm uppercase tracking-wide mb-2">Philosophy</span>
          <h2 className="text-4xl font-bold text-white mb-2">Development Mindset</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-teal-300"></div>
        </div>
        
        <div className="space-y-10">
          <div 
            ref={beliefRef}
            className={`p-8 rounded-lg bg-gray-800/50 border border-teal-500/30 max-w-4xl mx-auto hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300 cursor-default backdrop-blur-sm ${
              beliefVisible ? 'animate-popOut' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.3s' }}
          >
            <p className="text-lg text-gray-200 leading-relaxed text-center font-semibold text-teal-300">
              {philosophy.belief}
            </p>
          </div>
          
          <div>
            <h3 className="text-2xl font-semibold text-white mb-8 text-center">My Development Mindset</h3>
            <div 
              ref={mindsetRef}
              className="grid md:grid-cols-2 gap-6"
            >
              {philosophy.mindset.map((item, index) => (
                <div 
                  key={index}
                  className={`p-8 rounded-lg bg-gray-800/50 border border-teal-500/30 hover:border-teal-500/60 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300 backdrop-blur-sm group cursor-default ${
                    mindsetVisible ? 'animate-popOut' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${0.5 + index * 0.2}s` }}
                >
                  <div className="flex gap-4">
                    <span className="w-2 h-2 bg-gradient-to-b from-teal-400 to-teal-500 rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></span>
                    <p className="text-base text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300">{item}</p>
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

export default Philosophy;
