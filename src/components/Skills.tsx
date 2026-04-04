import React from 'react';
import { skills } from '../data/content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface SkillCategoryProps {
  title: string;
  icon: string;
  skillList: string[];
  index: number;
  isVisible: boolean;
}

const SkillCategory: React.FC<SkillCategoryProps> = ({ title, icon, skillList, index, isVisible }) => {
  return (
    <div 
      className={`p-8 rounded-lg bg-gray-800/50 border border-teal-500/20 hover:border-teal-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/10 backdrop-blur-sm group cursor-default ${
        isVisible ? 'animate-popOut' : 'opacity-0'
      }`}
      style={{ animationDelay: `${0.3 + index * 0.2}s` }}
    >
      <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg mb-4 flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-8 group-hover:text-teal-300 transition-colors duration-300">{title}</h3>
      <ul className="space-y-3">
        {skillList.map((skill, i) => (
          <li key={i} className="text-base text-gray-300 leading-relaxed flex items-center group/item hover:translate-x-1 transition-transform duration-300">
            <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 group-hover/item:bg-teal-300 transition-colors duration-300"></span>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Skills: React.FC = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-20 bg-gradient-dark relative">
      <div className="absolute right-0 top-1/2 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl -z-0"></div>
      
      <div className="container max-w-5xl mx-auto px-6 w-full relative z-10">
        <div 
          ref={headerRef}
          className={`mb-12 ${headerVisible ? 'animate-slideInLeft' : 'opacity-0'}`}
          style={{ animationDelay: '0.1s' }}
        >
          <span className="inline-block text-teal-300 font-semibold text-sm uppercase tracking-wide mb-2">Expertise</span>
          <h2 className="text-4xl font-bold text-white mb-2">Technical Skills</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-400 to-teal-600"></div>
        </div>
        
        <div 
          ref={contentRef}
          className="grid md:grid-cols-3 gap-8"
        >
          <SkillCategory 
            title="Frontend Development" 
            icon="🎨"
            skillList={skills.frontend} 
            index={0} 
            isVisible={contentVisible}
          />
          <SkillCategory 
            title="Backend Development" 
            icon="⚙️"
            skillList={skills.backend} 
            index={1} 
            isVisible={contentVisible}
          />
          <SkillCategory 
            title="Tools & Technologies" 
            icon="🛠️"
            skillList={skills.tools} 
            index={2} 
            isVisible={contentVisible}
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
