import React, { useState, useEffect } from 'react';

const SlideshowPDF = ({ urls = [], interval = 4000 }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!urls || urls.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % urls.length);
    }, interval);
    return () => clearInterval(timer);
  }, [urls, interval]);

  const prev = () => setCurrent((c) => (c - 1 + urls.length) % urls.length);
  const next = () => setCurrent((c) => (c + 1) % urls.length);

  return (
    <div className="relative w-full h-80 md:h-96 overflow-hidden rounded-lg bg-gray-100">
      {urls.map((url, i) => (
        <div
          key={url}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={url}
            alt={`slide-${i}`}
            className="w-full h-full object-contain"
          />
        </div>
      ))}

      {/* Arrows */}
      {urls.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 text-gray-800 p-2 rounded-full shadow hover:bg-white transition z-20"
          >
            ‹
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 text-gray-800 p-2 rounded-full shadow hover:bg-white transition z-20"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
};

export default SlideshowPDF;
