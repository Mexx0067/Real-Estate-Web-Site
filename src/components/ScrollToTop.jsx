import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import ContactFormModal from './ContactFormModal';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* Scroll to Top Button - Left Bottom */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed left-6 bottom-6 bg-amber-700 text-white p-4 rounded-full shadow-lg hover:bg-amber-800 transition z-40 flex items-center justify-center"
          aria-label="Scroll to top"
        >
          <ArrowUp size={24} />
        </button>
      )}

      {/* Contact Button - Right Bottom */}
      <button
        onClick={() => setShowContactForm(true)}
        className="fixed right-6 bottom-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition z-40 flex items-center justify-center"
        aria-label="Contact us"
      >
        <MessageCircle size={24} />
      </button>

      <ContactFormModal
        isOpen={showContactForm}
        onClose={() => setShowContactForm(false)}
      />
    </>
  );
};

export default ScrollToTop;

