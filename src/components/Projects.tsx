import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Project {
  title: string;
  description: string;
  link: string;
  github: string;
  technologies: string[];
  stats?: {
    stars?: number;
    forks?: number;
  };
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    title: 'CodeSpace',
    description: 'A full in-browser coding environment with Python execution and multi-file support. Write, run, and debug code directly in your browser with a Monaco Editor interface.',
    link: 'https://webcodespace.netlify.app',
    github: 'https://github.com/Umairism/codespace',
    technologies: ['React 18', 'TypeScript', 'Monaco Editor', 'Python'],
    featured: true,
  },
  {
    title: 'LinuxOS Desktop Environment',
    description: 'Web-based desktop environment with window management and system-like UI behavior. Experience a fully functional desktop interface built entirely in modern web technologies.',
    link: 'https://linuxos.netlify.app',
    github: 'https://github.com/Umairism/linuxos-desktop',
    technologies: ['JavaScript', 'HTML5', 'CSS3'],
    featured: true,
  },
  {
    title: 'SlimeTube Video Platform',
    description: 'Video streaming platform with offline support using IndexedDB. Stream videos seamlessly with offline capability for uninterrupted viewing experience.',
    link: 'https://flixii.netlify.app',
    github: 'https://github.com/Umairism/SlimeTube',
    technologies: ['React 18', 'TypeScript', 'Vite', 'IndexedDB'],
    featured: true,
  },
  {
    title: 'ModernShop E-Commerce',
    description: 'Full-stack e-commerce prototype with product flow, cart logic, and backend functions. Complete shopping experience with integrated payment processing.',
    link: 'https://myecoms.netlify.app',
    github: 'https://github.com/Umairism/ModernShop',
    technologies: ['React', 'Node.js', 'Netlify Functions'],
  },
  {
    title: 'Advanced Pentest Framework',
    description: 'Modular penetration-testing toolkit with automation and multi-threaded scanning. Professional security testing framework for vulnerability assessment and network analysis.',
    link: 'https://github.com/Umairism/advanced-pentest-framework',
    github: 'https://github.com/Umairism/advanced-pentest-framework',
    technologies: ['Python', 'Scapy', 'Tkinter'],
  },
  {
    title: 'Blockchain Certificate System',
    description: 'Certificate verification system using a custom blockchain for tamper resistance. Secure and verifiable certificate issuance with blockchain technology.',
    link: 'https://github.com/Umairism/blockchain-certificate',
    github: 'https://github.com/Umairism/blockchain-certificate',
    technologies: ['React', 'TypeScript', 'Flask', 'Python'],
  },
];

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-lg border bg-gray-800/50 backdrop-blur-sm transition-all duration-500 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-500/20 ${
        isVisible
          ? 'animate-popOut opacity-100'
          : 'opacity-0'
      }`}
      style={{ 
        animationDelay: `${0.2 + index * 0.15}s`,
        borderColor: 'rgba(13, 148, 136, 0.3)',
      }}
    >
      {/* Background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <div className="relative p-6 sm:p-8">
        {/* Featured badge */}
        {project.featured && (
          <div className="inline-block mb-4 px-3 py-1 bg-teal-500/20 border border-teal-400/50 rounded-full">
            <span className="text-xs font-semibold text-teal-300">Featured</span>
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 group-hover:text-teal-300 transition-colors duration-300">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6 line-clamp-3 group-hover:text-gray-300 transition-colors duration-300">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.map((tech, i) => (
            <span
              key={i}
              className="px-2 py-1 text-xs font-medium text-teal-300 bg-teal-500/10 border border-teal-500/30 rounded-full group-hover:border-teal-500/60 transition-colors duration-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-300 border border-teal-400/50 rounded-lg hover:bg-teal-500/10 hover:border-teal-400 transition-all duration-300"
          >
            View Code
            <span className="text-lg">→</span>
          </a>
          {project.link !== project.github && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-teal-600/50 border border-teal-500/50 rounded-lg hover:bg-teal-600 hover:border-teal-400 transition-all duration-300"
            >
              Live Demo
              <span className="text-lg">↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

interface ProjectsProps {
  limit?: number;
  showViewAll?: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ limit, showViewAll = false }) => {
  const displayProjects = limit ? PROJECTS.slice(0, limit) : PROJECTS;
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-20 bg-gradient-dark relative">
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl -z-0"></div>

      <div className="container max-w-5xl mx-auto px-6 w-full relative z-10">
        <div ref={ref} className={`mb-12 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <span className="inline-block text-teal-300 font-semibold text-sm uppercase tracking-wide mb-2">
            Featured Work
          </span>
          <h2 className="text-4xl font-bold text-white mb-2">Recent Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-teal-300"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {showViewAll && displayProjects.length < PROJECTS.length && (
          <div className="mt-12 text-center">
            <a
              href="#projects"
              className="inline-block px-8 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 hover:shadow-lg hover:shadow-teal-600/50 transition-all duration-300 font-semibold"
            >
              View All Projects
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
export { PROJECTS };
