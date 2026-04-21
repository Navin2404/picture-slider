import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(titleRef.current.children, 
      { y: 150, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, stagger: 0.1, ease: "power4.out", delay: 0.5 }
    )
    .fromTo(subtitleRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 2, ease: "power2.out" },
      "-=1"
    );
  }, []);

  return (
    <div className="w-screen h-screen flex-shrink-0 flex flex-col items-center justify-center relative px-6 md:px-20">
      <div className="overflow-hidden w-full text-center">
        <h1 
          ref={titleRef} 
          className="text-7xl md:text-[12vw] font-serif uppercase leading-[0.9] tracking-tighter flex justify-center flex-wrap"
        >
          {['A', 'n', 't', 'i', 'g', 'r', 'a', 'v', 'i', 't', 'y'].map((char, index) => (
            <span key={index} className="inline-block transform origin-bottom">{char}</span>
          ))}
        </h1>
      </div>
      <div 
        ref={subtitleRef}
        className="mt-12 text-sm md:text-base font-sans tracking-[0.3em] uppercase text-gray-400"
      >
        Digital Art & Motion Direction
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50">
        <span className="text-xs uppercase tracking-widest writing-vertical">Scroll</span>
        <div className="w-[1px] h-12 bg-white origin-top animate-pulse"></div>
      </div>
    </div>
  );
};

export default Hero;
