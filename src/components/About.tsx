import React from 'react';
import { about, currentFocus } from '../data/content';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container max-w-5xl mx-auto px-6 w-full">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">About Me</h2>
        <div className="space-y-8">
          <p className="text-lg text-gray-600 leading-relaxed text-center max-w-4xl mx-auto">
            {about.description}
          </p>
          <p className="text-lg text-gray-600 leading-relaxed text-center max-w-4xl mx-auto">
            {about.approach}
          </p>
          
          <div className="pt-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Current Focus</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {currentFocus.map((focus, index) => (
                <div key={index} className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
                  <p className="text-base text-gray-600 leading-relaxed">{focus}</p>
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
