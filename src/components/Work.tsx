import React from 'react';
import { work, professionalGoals } from '../data/content';

const Work: React.FC = () => {
  return (
    <section id="work" className="py-20 bg-white relative">
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-teal-100/20 rounded-full blur-3xl -z-0"></div>
      
      <div className="container max-w-5xl mx-auto px-6 w-full relative z-10">
        <div className="mb-12">
          <span className="inline-block text-teal-600 font-semibold text-sm uppercase tracking-wide mb-2">Portfolio</span>
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Selected Work</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-teal-300"></div>
        </div>
        
        <div className="space-y-8">
          <div className="p-8 rounded-lg border border-teal-100 bg-gradient-to-br from-teal-50/50 to-white hover:border-teal-300 transition duration-300 hover:shadow-lg hover:shadow-teal-500/10">
            <div className="flex items-start justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Portfolio</h3>
              <span className="px-3 py-1 bg-teal-100 text-teal-700 text-xs font-semibold rounded-full">External</span>
            </div>
            
            <a 
              href={work.portfolioUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-teal-600 hover:text-teal-700 transition duration-300 inline-block mb-8 font-semibold flex items-center gap-2"
            >
              {work.portfolioUrl}
              <span>↗</span>
            </a>
            
            <p className="text-base text-gray-700 mb-6 leading-relaxed font-semibold text-teal-700">Key Project Types:</p>
            <ul className="space-y-3">
              {work.projectTypes.map((project, index) => (
                <li key={index} className="text-base text-gray-700 leading-relaxed flex items-center gap-3">
                  <span className="w-2 h-2 bg-teal-500 rounded-full flex-shrink-0"></span>
                  {project}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-lg border border-teal-100 bg-gradient-to-br from-teal-50/50 to-white hover:border-teal-300 transition duration-300 hover:shadow-lg hover:shadow-teal-500/10">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
              <span className="w-3 h-3 bg-teal-500 rounded-full"></span>
              Professional Goals
            </h3>
            <p className="text-base text-gray-700 mb-6 leading-relaxed">
              {professionalGoals.goal}
            </p>
            <p className="text-base text-gray-700 leading-relaxed">
              {professionalGoals.interests}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
