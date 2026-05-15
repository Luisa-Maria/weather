import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/30 py-section-gap">
      <div className="flex flex-col md:flex-row justify-between items-center px-container-padding-mobile md:px-container-padding-desktop gap-gutter max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="text-headline-sm text-primary opacity-80">Clima Real</div>
          <p className="text-body-md text-on-surface-variant">© 2026  Clima real. by Luisa Montalvo</p>
        </div>
       
      </div>
    </footer>
  );
};

export default Footer;
