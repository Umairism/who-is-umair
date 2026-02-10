import React from 'react';
import { contact, availability } from '../data/content';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container max-w-5xl mx-auto px-6 w-full">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Connect With Me</h2>
        
        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Email</h3>
              <a 
                href={`mailto:${contact.email}`}
                className="text-base text-blue-600 hover:text-blue-700 transition duration-300"
              >
                {contact.email}
              </a>
            </div>
            
            <div className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Phone</h3>
              <a 
                href={`tel:${contact.phone}`}
                className="text-base text-blue-600 hover:text-blue-700 transition duration-300"
              >
                {contact.phone}
              </a>
            </div>

            <div className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">GitHub</h3>
              <a 
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base text-blue-600 hover:text-blue-700 transition duration-300 break-all"
              >
                {contact.github}
              </a>
            </div>
            
            <div className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">LinkedIn</h3>
              <a 
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base text-blue-600 hover:text-blue-700 transition duration-300 break-all"
              >
                {contact.linkedin}
              </a>
            </div>
          </div>

          <div className="p-8 rounded-xl shadow-sm border border-gray-200 bg-white">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Availability</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              {availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
