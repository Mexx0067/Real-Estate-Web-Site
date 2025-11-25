import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HomePage = ({ setCurrentPage }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200',
      alt: 'Modern luxury building'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200',
      alt: 'Contemporary residential complex'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200',
      alt: 'Premium commercial development'
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div>
      {/* Hero Banner with Slideshow */}
      <section className="relative bg-gradient-to-r from-amber-600 to-amber-500 text-white pt-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="z-10">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
                Your Trusted Real Estate Partner
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-amber-50 animate-fade-in">
                Discover premium properties and exceptional service. Building dreams, one property at a time.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setCurrentPage('projects')}
                  className="bg-amber-50 text-amber-700 px-8 py-3 rounded-lg font-semibold hover:bg-white transition transform hover:scale-105"
                >
                  View Properties
                </button>
                <button
                  onClick={() => setCurrentPage('projects')}
                  className="bg-transparent border-2 border-amber-50 text-amber-50 px-8 py-3 rounded-lg font-semibold hover:bg-amber-50 hover:text-amber-700 transition"
                >
                  Explore Developers
                </button>
              </div>
            </div>
            
            {/* Slideshow Container */}
            <div className="mt-8 md:mt-0 relative">
              <div className="relative rounded-lg shadow-2xl overflow-hidden h-[400px] md:h-[500px]">
                {/* Slides */}
                <div className="relative w-full h-full">
                  {slides.map((slide, index) => (
                    <div
                      key={slide.id}
                      className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                        index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    </div>
                  ))}
                </div>

                {/* Navigation Arrows */}
                <button
                  onClick={goToPrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition z-20 backdrop-blur-sm"
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={goToNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition z-20 backdrop-blur-sm"
                  aria-label="Next slide"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentSlide
                          ? 'bg-white w-8'
                          : 'bg-white/50 w-2 hover:bg-white/75'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Experience Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white rounded-lg shadow-sm m-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Who We Are</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            With over 15 years of experience in the real estate industry, we've successfully 
            completed hundreds of projects that have transformed communities and businesses.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-lg hover:shadow-lg transition">
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">15+ Years Experience</h3>
            <p className="text-gray-600">
              Decades of expertise in real estate development and property management.
            </p>
          </div>
          <div className="text-center p-6 rounded-lg hover:shadow-lg transition">
            <div className="text-5xl mb-4">💎</div>
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">Premium Quality</h3>
            <p className="text-gray-600">
              Every project is built with the highest standards and finest materials.
            </p>
          </div>
          <div className="text-center p-6 rounded-lg hover:shadow-lg transition">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">Trusted Partners</h3>
            <p className="text-gray-600">
              Working with leading developers to bring you the best properties.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Gallery/Slideshow Section */}
      <section className="bg-amber-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Featured Projects</h2>
            <p className="text-xl text-gray-600">
              Explore some of our completed and ongoing developments
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative rounded-lg overflow-hidden shadow-lg group cursor-pointer hover:shadow-xl transition">
                <img
                  src={`https://images.unsplash.com/photo-${1486406146926 + i}?w=800`}
                  alt={`Project ${i}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">Premium Development {i}</h3>
                    <p className="text-sm">Modern living spaces in prime locations</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button
              onClick={() => setCurrentPage('projects')}
              className="bg-amber-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-800 transition"
            >
              View All Projects
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600">
            Comprehensive real estate solutions tailored to your needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition hover:border-l-4 hover:border-amber-700">
            <div className="text-4xl mb-4">🏢</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Property Sales</h3>
            <p className="text-gray-600 text-sm">
              Expert assistance in buying and selling properties
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition hover:border-l-4 hover:border-amber-700">
            <div className="text-4xl mb-4">🔑</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Property Management</h3>
            <p className="text-gray-600 text-sm">
              Professional management services for your investments
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition hover:border-l-4 hover:border-amber-700">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Consultation</h3>
            <p className="text-gray-600 text-sm">
              Expert advice on real estate investments and opportunities
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition hover:border-l-4 hover:border-amber-700">
            <div className="text-4xl mb-4">💼</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Developer Relations</h3>
            <p className="text-gray-600 text-sm">
              Direct partnerships with leading property developers
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

