import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './Hero';
import ProjectCard from './ProjectCard';
import { projects } from '../dummyData';

gsap.registerPlugin(ScrollTrigger);

const Gallery = ({ onProjectClick }) => {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    // Determine the total scrollable width
    const totalWidth = wrapperRef.current.scrollWidth;
    const windowWidth = window.innerWidth;
    
    // Amount to scroll horizontally
    const scrollAmount = totalWidth - windowWidth;

    const ctx = gsap.context(() => {
      // Create the horizontal scroll animation
      const tween = gsap.to(wrapperRef.current, {
        x: -scrollAmount,
        ease: "none"
      });

      // Link animation to ScrollTrigger
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: `+=${scrollAmount}`,
        pin: true,
        animation: tween,
        scrub: 1, // Smooth scrubbing, takes 1 second to "catch up" - adds inertia/momentum feel
        invalidateOnRefresh: true
      });

      // Add reveal animations for images as they come into view horizontally
      const cards = gsap.utils.toArray('.project-card');
      
      cards.forEach((card, i) => {
        const img = card.querySelector('img');
        
        // This is a bit tricky with horizontal scrolling pinned containers
        // We use containerAnimation to trigger based on the horizontal tween
        gsap.fromTo(img, 
          { scale: 0.9, autoAlpha: 0 },
          { 
            scale: 1, 
            autoAlpha: 1, 
            duration: 1.5, 
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left 80%", // When left side of card hits 80% of viewport width
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    });

    return () => {
      ctx.revert(); // Cleanup on unmount
    };
  }, []);

  return (
    <div ref={containerRef} className="h-screen w-full bg-background overflow-hidden relative">
      <div 
        ref={wrapperRef} 
        className="flex h-full w-max items-center pr-[10vw]"
      >
        <Hero />
        
        <div className="flex gap-16 md:gap-32 pl-[10vw] pr-[20vw]">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index} 
              onProjectClick={onProjectClick} 
            />
          ))}
        </div>
      </div>
      
      {/* Scroll Progress Indicator */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gray-900 z-30">
        <div className="h-full bg-white origin-left scroll-progress"></div>
      </div>
    </div>
  );
};

export default Gallery;
