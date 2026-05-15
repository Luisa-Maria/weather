import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 z-50 w-full bg-surface/80 backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(0,109,62,0.08)]">
      <nav className="flex justify-between items-center w-full px-container-padding-mobile md:px-container-padding-desktop py-4 max-w-7xl mx-auto">
        <div className="text-headline-sm md:text-headline-md font-bold text-primary tracking-tight">
          Clima Real
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a className="text-label-md text-primary font-bold border-b-2 border-primary pb-1" href="#">clima</a>
        </div>
       
      </nav>
    </header>
  );
};

export default Header;
