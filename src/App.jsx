import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import SlideInNotification from './components/SlideInNotification';
import HomePage from './components/pages/HomePage';
import ProjectsPage from './components/pages/ProjectsPage';
import AboutPage from './components/pages/AboutPage';
import ContactPage from './components/pages/ContactPage';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="min-h-screen bg-amber-50">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="pt-16">
        {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
        {currentPage === 'projects' && <ProjectsPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
      </div>
      <Footer setCurrentPage={setCurrentPage} />
      <ScrollToTop />
      <SlideInNotification />
    </div>
  );
};

export default App;
