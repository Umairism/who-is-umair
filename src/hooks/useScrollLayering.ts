import { useEffect, useState } from 'react';

interface LayerConfig {
  sectionId: string;
  layer: number;
}

export const useScrollLayering = (sections: LayerConfig[]) => {
  const [visibleLayers, setVisibleLayers] = useState<Record<string, { zIndex: number; opacity: number }>>({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      const newLayers: Record<string, { zIndex: number; opacity: number }> = {};

      sections.forEach((section, index) => {
        const sectionScrollPosition = index * windowHeight;
        const nextSectionScrollPosition = (index + 1) * windowHeight;
        
        // Calculate progress: 0 = not yet visible, 1 = fully visible, > 1 = past and hidden
        const scrollProgress = (scrollY - sectionScrollPosition) / windowHeight;
        
        if (scrollProgress < 0) {
          // Not yet reached - completely hidden
          newLayers[section.sectionId] = { zIndex: section.layer - 10, opacity: 0 };
        } else if (scrollProgress >= 0 && scrollProgress < 1) {
          // Currently in this section - show with transition
          const opacity = Math.min(1, Math.max(0, scrollProgress));
          const zIndex = section.layer + Math.floor(opacity * 100);
          newLayers[section.sectionId] = { zIndex, opacity };
        } else {
          // Past this section - fade out and hide below
          const nextScrollProgress = (scrollY - nextSectionScrollPosition) / windowHeight;
        //   const opacity = Math.max(0, 1 - Math.min(0.5, nextScrollProgress));
          newLayers[section.sectionId] = { zIndex: section.layer - 100, opacity: -100 * nextScrollProgress };
        }
      });

      setVisibleLayers(newLayers);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return visibleLayers;
};
