/* Hero Section */

import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero({ scrollProgress }: { scrollProgress: number }) {
        const heroImages = [
    'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600&q=90',
    'event-2.webp',
    'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1600&q=90'
  ];

  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-[80vh] md:h-screen relative overflow-hidden">
      {heroImages.map((img, idx) => (
        <div
          key={idx}
          className="absolute inset-0 transition-opacity duration-2000 ease-in-out"
          style={{
            opacity: currentHero === idx ? 1 : 0,
            transform: currentHero === idx ? 'scale(1)' : 'scale(1.05)',
            transition: 'opacity 2s ease-in-out, transform 8s ease-out'
          }}
        >
          <img
            src={img}
            alt="Balloon Installation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
        </div>
      ))}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10 px-4 sm:px-6">
          <div
            className="text-center space-y-4 max-w-3xl"
            style={{
              opacity: Math.max(0, 1 - scrollProgress * 3),
              transform: `translateY(${scrollProgress * 60}px)`
            }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light tracking-wide mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
              Balloon Art,<br />Curated.
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl font-light tracking-widest opacity-90">
              Sculptural installations for memorable moments
            </p>
          </div>

          <div className="absolute bottom-8 md:bottom-12 animate-bounce">
            <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8 opacity-60" />
          </div>
        </div>
      </section>
      );
    }