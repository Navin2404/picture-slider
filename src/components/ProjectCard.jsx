import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const ProjectCard = ({ project, index, onProjectClick }) => {
  const cardRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // We will handle the scroll animation in the Gallery component using ScrollTrigger
    // But we can add the floating effect here
    
    // Subtle antigravity floating effect
    const floatY = 10 + Math.random() * 15;
    const duration = 3 + Math.random() * 2;
    
    gsap.to(cardRef.current, {
      y: `+=${floatY}`,
      duration: duration,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: index * 0.2
    });
  }, [index]);

  // Staggered layout calculation
  // We apply different top margins based on index to create a masonry feel in horizontal scroll
  const getMarginTop = () => {
    if (index % 3 === 0) return 'mt-[10vh]';
    if (index % 3 === 1) return 'mt-[30vh]';
    return 'mt-[50vh]';
  };

  return (
    <div 
      ref={cardRef}
      className={`relative w-[70vw] md:w-[35vw] lg:w-[25vw] flex-shrink-0 px-4 group cursor-pointer cursor-hover-target project-card ${getMarginTop()}`}
      onClick={() => onProjectClick(project)}
    >
      <div className="overflow-hidden bg-gray-900 group-hover:scale-[0.98] transition-transform duration-700 ease-out">
        <div className={`relative w-full ${project.aspectRatio || 'aspect-[3/4]'} overflow-hidden`}>
          {/* Liquid/Grayscale hover effect */}
          <img 
            ref={imageRef}
            src={project.imageUrl} 
            alt={project.title}
            className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out origin-center"
          />
          <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-0 transition-all duration-500"></div>
        </div>
      </div>
      
      <div className="mt-6 flex justify-between items-end">
        <div>
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">{project.category}</p>
          <h2 className="text-2xl font-serif">{project.title}</h2>
        </div>
        <div className="text-sm font-medium text-gray-400">
          {project.year}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
