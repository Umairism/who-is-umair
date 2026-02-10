import React from 'react';
import { philosophy } from '../data/content';

const Philosophy: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container max-w-5xl mx-auto px-6 w-full">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Development Philosophy</h2>
        
        <div className="space-y-10">
          <div className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed text-center">
              {philosophy.belief}
            </p>
          </div>
          
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">My Development Mindset</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {philosophy.mindset.map((item, index) => (
                <div key={index} className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
                  <p className="text-base text-gray-600 leading-relaxed">{item}</p>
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
