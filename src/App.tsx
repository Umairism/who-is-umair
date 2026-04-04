import Navbar from './layout/Navbar';
import Footer from './layout/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Philosophy from './components/Philosophy';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Philosophy />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
