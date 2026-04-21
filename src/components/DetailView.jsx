import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { gsap } from 'gsap';

const DetailView = ({ project, onClose }) => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    
    const tl = gsap.timeline();
    
    // Entrance animation
    tl.fromTo(containerRef.current,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.5, ease: "power2.inOut" }
    )
    .fromTo(imageRef.current,
      { scale: 1.1, autoAlpha: 0 },
      { scale: 1, autoAlpha: 1, duration: 1.2, ease: "power4.out" },
      "-=0.1"
    )
    .fromTo(contentRef.current.children,
      { y: 40, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
      "-=0.8"
    );
    
    // Prevent scrolling behind
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  const handleClose = () => {
    // Exit animation
    gsap.to(containerRef.current, {
      autoAlpha: 0,
      duration: 0.5,
      ease: "power2.inOut",
      onComplete: onClose
    });
  };

  if (!project) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-50 bg-background flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden invisible"
    >
      <button 
        onClick={handleClose}
        className="fixed top-8 right-8 z-50 p-4 bg-black bg-opacity-20 hover:bg-opacity-40 backdrop-blur-md rounded-full transition-all cursor-hover-target text-white"
      >
        <X size={24} />
      </button>

      <div className="w-full lg:w-3/5 h-[50vh] lg:h-screen relative overflow-hidden">
        <img 
          ref={imageRef}
          src={project.imageUrl} 
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div 
        ref={contentRef}
        className="w-full lg:w-2/5 min-h-[50vh] lg:h-screen flex flex-col justify-center p-8 md:p-16 lg:p-24 bg-background text-foreground"
      >
        <div className="mb-4">
          <span className="text-xs uppercase tracking-widest text-gray-500" style={{ color: project.color }}>
            {project.category} • {project.year}
          </span>
        </div>
        
        <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">
          {project.title}
        </h2>
        
        <div className="space-y-6 text-gray-400 font-light leading-relaxed mb-12">
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, 
            totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae.
          </p>
          <p>
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur 
            magni dolores eos qui ratione voluptatem sequi nesciunt.
          </p>
        </div>
        
        <button className="self-start uppercase text-xs font-bold tracking-widest border-b border-white pb-2 hover:text-gray-300 hover:border-gray-300 transition-colors cursor-hover-target">
          View Live Project
        </button>
      </div>
    </div>
  );
};

export default DetailView;
