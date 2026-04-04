import React from 'react';
import { contact, availability } from '../data/content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ContactCardProps {
  href: string;
  title: string;
  value: string;
  isEmail?: boolean;
  isPhone?: boolean;
  index: number;
  isVisible: boolean;
}

const ContactCard: React.FC<ContactCardProps> = ({ href, title, value, isEmail, isPhone, index, isVisible }) => {
  return (
    <a 
      href={href}
      target={href.startsWith('http') && !isEmail && !isPhone ? '_blank' : undefined}
      rel={href.startsWith('http') && !isEmail && !isPhone ? 'noopener noreferrer' : undefined}
      className={`p-8 rounded-lg bg-gray-800/50 border border-teal-500/20 hover:border-teal-500/50 hover:bg-gray-800/70 transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/10 backdrop-blur-sm group cursor-pointer transform hover:scale-105 ${
        isVisible ? 'animate-popOut' : 'opacity-0'
      }`}
      style={{ animationDelay: `${0.3 + index * 0.15}s` }}
    >
      <h3 className="text-lg font-semibold text-teal-300 mb-4 group-hover:text-teal-200 transition-all duration-300">{title}</h3>
      <p className="text-base text-gray-300 group-hover:text-white transition-colors duration-300 break-all">
        {value}
      </p>
    </a>
  );
};

const Contact: React.FC = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();
  const { ref: availabilityRef, isVisible: availabilityVisible } = useScrollAnimation();

  return (
    <section id="contact" className="py-20 bg-gradient-dark relative">
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl -z-0"></div>
      
      <div className="container max-w-5xl mx-auto px-6 w-full relative z-10">
        <div 
          ref={headerRef}
          className={`mb-12 ${headerVisible ? 'animate-slideInDown' : 'opacity-0'}`}
          style={{ animationDelay: '0.1s' }}
        >
          <span className="inline-block text-teal-300 font-semibold text-sm uppercase tracking-wide mb-2">Get in touch</span>
          <h2 className="text-4xl font-bold text-white mb-2">Let's Connect</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-400 to-teal-600 inline-block"></div>
        </div>
        
        <div className="space-y-8">
          <div 
            ref={contentRef}
            className="grid md:grid-cols-2 gap-8"
          >
            <ContactCard 
              href={`mailto:${contact.email}`}
              title="Email"
              value={contact.email}
              isEmail
              index={0}
              isVisible={contentVisible}
            />
            <ContactCard 
              href={`tel:${contact.phone}`}
              title="Phone"
              value={contact.phone}
              isPhone
              index={1}
              isVisible={contentVisible}
            />
            <ContactCard 
              href={contact.github}
              title="GitHub"
              value={contact.github}
              index={2}
              isVisible={contentVisible}
            />
            <ContactCard 
              href={contact.linkedin}
              title="LinkedIn"
              value={contact.linkedin}
              index={3}
              isVisible={contentVisible}
            />
          </div>

          <div 
            ref={availabilityRef}
            className={`p-8 rounded-lg bg-gradient-to-br from-teal-600/20 to-teal-500/10 border border-teal-500/30 backdrop-blur-sm hover:border-teal-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/20 ${
              availabilityVisible ? 'animate-popOut' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.9s' }}
          >
            <h3 className="text-2xl font-semibold text-teal-300 mb-6 flex items-center gap-3">
              <span className="w-3 h-3 bg-teal-400 rounded-full animate-glow"></span>
              Availability
            </h3>
            <p className="text-lg text-gray-200 leading-relaxed">
              {availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
