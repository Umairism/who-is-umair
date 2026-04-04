import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Footer: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <footer ref={ref} className="py-12 border-t border-teal-500/20 bg-gradient-dark">
      <div className="container max-w-5xl mx-auto px-6 w-full">
        <div className={`text-center space-y-3 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <p className="text-base text-gray-300 hover:text-white transition-colors duration-300">
            © {new Date().getFullYear()} Umair Hakeem. All rights reserved.
          </p>
          <p className="text-sm text-gray-400 hover:text-gray-300 transition-colors duration-300">
            Built with <span className="text-teal-300 font-semibold hover:text-teal-200 transition-colors duration-300 cursor-default">React</span>, <span className="text-teal-300 font-semibold hover:text-teal-200 transition-colors duration-300 cursor-default">TypeScript</span> & <span className="text-teal-300 font-semibold hover:text-teal-200 transition-colors duration-300 cursor-default">Tailwind CSS</span>
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <a href="#" className="text-teal-400 hover:text-teal-300 transition-all duration-300 text-sm hover:underline">Privacy</a>
            <span className="text-gray-600">•</span>
            <a href="#" className="text-teal-400 hover:text-teal-300 transition-all duration-300 text-sm hover:underline">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
