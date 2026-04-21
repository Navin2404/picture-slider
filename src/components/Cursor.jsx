import React, { useEffect, useRef, useState } from 'react';
import useMousePosition from '../hooks/useMousePosition';
import { gsap } from 'gsap';

const Cursor = () => {
  const { x, y } = useMousePosition();
  const outlineRef = useRef(null);
  const dotRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-hover-target')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  useEffect(() => {
    if (x === 0 && y === 0) return;
    
    gsap.to(dotRef.current, {
      x: x,
      y: y,
      duration: 0.1,
      ease: "power2.out"
    });

    gsap.to(outlineRef.current, {
      x: x,
      y: y,
      duration: 0.4,
      ease: "power3.out"
    });
  }, [x, y]);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block"></div>
      <div 
        ref={outlineRef} 
        className={`cursor-outline hidden md:block ${isHovering ? 'cursor-hover' : ''}`}
      ></div>
    </>
  );
};

export default Cursor;
