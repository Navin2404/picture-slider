import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-40 p-6 flex justify-between items-center mix-blend-difference text-white pointer-events-none">
      <div className="text-xl font-medium tracking-tighter uppercase pointer-events-auto cursor-hover-target">
        Camille <span className="font-serif italic text-gray-400">Studio</span>
      </div>
      
      <ul className="flex gap-8 text-sm font-medium uppercase tracking-widest pointer-events-auto">
        <li><a href="#" className="hover:text-gray-400 transition-colors cursor-hover-target">Work</a></li>
        <li><a href="#" className="hover:text-gray-400 transition-colors cursor-hover-target">About</a></li>
        <li><a href="#" className="hover:text-gray-400 transition-colors cursor-hover-target">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
