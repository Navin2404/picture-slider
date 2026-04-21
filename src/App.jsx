import React, { useState, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Navbar from './components/Navbar';
import Gallery from './components/Gallery';
import Cursor from './components/Cursor';
import DetailView from './components/DetailView';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    // Initialize Lenis for smooth inertia scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      direction: 'vertical', 
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false, // keep false for native touch scroll feeling
      touchMultiplier: 2,
      infinite: false,
    });

    // Integration with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Progress bar animation
    lenis.on('scroll', ({ progress }) => {
      gsap.to('.scroll-progress', {
        scaleX: progress,
        duration: 0.1,
        ease: 'none'
      });
    });

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
    };
  }, []);

  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-white selection:text-black">
      <Cursor />
      <Navbar />
      
      <main>
        <Gallery onProjectClick={(project) => setSelectedProject(project)} />
      </main>

      <DetailView 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}

export default App;
