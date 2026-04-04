import { useScrollLayering } from './hooks/useScrollLayering';
import Navbar from './layout/Navbar';
import Footer from './layout/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Philosophy from './components/Philosophy';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  const sections = [
    { sectionId: 'hero', layer: 0 },
    { sectionId: 'about', layer: 10 },
    { sectionId: 'skills', layer: 20 },
    { sectionId: 'philosophy', layer: 30 },
    { sectionId: 'projects', layer: 40 },
    { sectionId: 'contact', layer: 50 },
    { sectionId: 'footer', layer: 60 },
  ];

  const layering = useScrollLayering(sections);

  const getLayerStyle = (sectionId: string): React.CSSProperties => {
    const layer = layering[sectionId] || { zIndex: -1, opacity: 0 };
    return {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      zIndex: layer.zIndex,
      opacity: layer.opacity,
      transition: 'opacity 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), z-index 0.8s ease-out',
      pointerEvents: layer.opacity > 0.1 ? 'auto' : 'none',
      overflowY: layer.opacity > 0.1 ? 'auto' : 'hidden',
      overflowX: 'hidden',
      willChange: 'opacity, z-index',
    } as React.CSSProperties;
  };

  const totalHeight = sections.length * 100; // Each section is 100vh

  return (
    <>
      <Navbar />
      
      {/* Scroll container to enable scrolling */}
      <div style={{ height: `${totalHeight}vh`, position: 'relative', pointerEvents: 'none' }}>
        {/* Fixed layered sections */}
        <div id="hero" style={getLayerStyle('hero')}>
          <Hero />
        </div>
        <div id="about" style={getLayerStyle('about')}>
          <About />
        </div>
        <div id="skills" style={getLayerStyle('skills')}>
          <Skills />
        </div>
        <div id="philosophy" style={getLayerStyle('philosophy')}>
          <Philosophy />
        </div>
        <div id="projects" style={getLayerStyle('projects')}>
          <Projects />
        </div>
        <div id="contact" style={getLayerStyle('contact')}>
          <Contact />
        </div>
        <div id="footer" style={getLayerStyle('footer')}>
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
