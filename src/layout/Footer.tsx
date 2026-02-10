import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-gray-200 bg-white">
      <div className="container max-w-5xl mx-auto px-6 w-full">
        <div className="text-center space-y-3">
          <p className="text-base text-gray-600">
            © {new Date().getFullYear()} Umair Hakeem. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Built with React, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
