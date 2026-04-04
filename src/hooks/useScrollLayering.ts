import { useEffect, useState } from 'react';

interface LayerConfig {
  sectionId: string;
  layer: number;
}

export const useScrollLayering = (sections: LayerConfig[]) => {
  const [visibleLayers, setVisibleLayers] = useState<Record<string, { zIndex: number; opacity: number; blur: number; scale: number }>>({});

  useEffect(() => {
    let rafId: number;

    const calculateLayers = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      const newLayers: Record<string, { zIndex: number; opacity: number; blur: number; scale: number }> = {};

      sections.forEach((section, index) => {
        const sectionStart = index * windowHeight;
        
        // Pure scroll progress: 0 = start of section, 1 = end of section
        let scrollProgress = (scrollY - sectionStart) / windowHeight;
        
        let opacity = 0;
        let zIndex = section.layer - 100;
        let blur = 0;
        let scale = 1;
        
        // Smooth easing function for better transitions
        const easeInOutCubic = (t: number): number => {
          return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        };
        
        // Layering zones without stagger offset
        if (scrollProgress < 0) {
          // Layer hasn't started yet - hidden
          opacity = 0;
          blur = 20;
          scale = 0.85;
          zIndex = section.layer - 100;
        } else if (scrollProgress >= 0 && scrollProgress <= 1) {
          // **ACTIVE LAYER ZONE** - 100% OPACITY, ZERO BLUR, FULL SCALE
          opacity = 1;
          blur = 0;
          scale = 1;
          zIndex = section.layer + 100;
        } else if (scrollProgress > 1 && scrollProgress <= 2) {
          // Layer is leaving - blur increases, fade out starts over full window height
          const exitProgress = (scrollProgress - 1) / 1.0;
          const easedExit = easeInOutCubic(exitProgress);
          opacity = Math.max(0, 1 - easedExit);
          blur = easedExit * 15;
          scale = 1 - easedExit * 0.08;
          zIndex = section.layer + Math.round((1 - easedExit) * 100);
        } else {
          // Layer is completely off - hidden and blurred
          opacity = 0;
          blur = 20;
          scale = 0.92;
          zIndex = section.layer - 100;
        }
        
        newLayers[section.sectionId] = { zIndex, opacity, blur: Math.round(blur * 2) / 2, scale };
      });

      setVisibleLayers(newLayers);
    };

    const handleScroll = () => {
      // Use requestAnimationFrame for smooth 60fps scrolling
      rafId = requestAnimationFrame(calculateLayers);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    calculateLayers(); // Call once on mount

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [sections]);

  return visibleLayers;
};
