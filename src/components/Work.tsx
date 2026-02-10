import React from 'react';
import { work, professionalGoals } from '../data/content';

const Work: React.FC = () => {
  return (
    <section id="work" className="py-20 bg-gray-50">
      <div className="container max-w-5xl mx-auto px-6 w-full">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Selected Work</h2>
        
        <div className="space-y-8">
          <div className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Portfolio</h3>
            <a 
              href={work.portfolioUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-base text-blue-600 hover:text-blue-700 transition duration-300 inline-block mb-8"
            >
              {work.portfolioUrl}
            </a>
            
            <p className="text-base text-gray-600 mb-6 leading-relaxed">My portfolio contains projects involving:</p>
            <ul className="space-y-4">
              {work.projectTypes.map((project, index) => (
                <li key={index} className="text-base text-gray-600 leading-relaxed">
                  {project}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Professional Goals</h3>
            <p className="text-base text-gray-600 mb-6 leading-relaxed">
              {professionalGoals.goal}
            </p>
            <p className="text-base text-gray-600 leading-relaxed">
              {professionalGoals.interests}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
