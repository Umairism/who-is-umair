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
    const layer = layering[sectionId] || { zIndex: -1, opacity: 0, blur: 20, scale: 0.85 };
    
    // Use blur and scale directly from hook for staggered depth of field effects
    const shadowOpacity = (1 - layer.opacity) * 0.4;
    // Only allow scrolling when layer is active (opacity >= 1)
    const isActive = layer.opacity >= 0.95;
    
    return {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      zIndex: layer.zIndex,
      opacity: layer.opacity,
      transform: `scale(${layer.scale}) translateZ(0)`,
      filter: `blur(${layer.blur}px)`,
      boxShadow: `inset 0 0 80px rgba(0, 0, 0, ${shadowOpacity})`,
      transition: 'opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 0.6s ease-out, box-shadow 0.6s ease-out, z-index 0.3s ease-out',
      pointerEvents: layer.opacity > 0.1 ? 'auto' : 'none',
      overflowY: isActive ? 'auto' : 'hidden',
      overflowX: 'hidden',
      touchAction: isActive ? 'auto' : 'none',
      willChange: 'opacity, transform, filter, z-index',
      backfaceVisibility: 'hidden',
      transformOrigin: 'center center',
      paddingTop: 'calc(64px)',
      boxSizing: 'border-box',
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
