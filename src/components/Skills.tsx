import React from 'react';
import { skills } from '../data/content';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container max-w-5xl mx-auto px-6 w-full">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Technical Skills</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-8">Frontend Development</h3>
            <ul className="space-y-4">
              {skills.frontend.map((skill, index) => (
                <li key={index} className="text-base text-gray-600 leading-relaxed">
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-8">Backend Development</h3>
            <ul className="space-y-4">
              {skills.backend.map((skill, index) => (
                <li key={index} className="text-base text-gray-600 leading-relaxed">
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-8">Tools & Technologies</h3>
            <ul className="space-y-4">
              {skills.tools.map((skill, index) => (
                <li key={index} className="text-base text-gray-600 leading-relaxed">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
