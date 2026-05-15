import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Background Blobs */}
      <div className="blob bg-[#86EFAC] w-[400px] h-[400px] -top-[100px] -left-[100px]"></div>
      <div className="blob bg-[#A7EAFC] w-[500px] h-[500px] bottom-[200px] -right-[100px]"></div>
      
      <Header />
      <main className="flex-grow pt-32 pb-section-gap">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
