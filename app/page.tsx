'use client';
import React, { useState, useEffect, useRef } from 'react';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import YoutubeShowcase from '@/components/YoutubeShowcase';
import Studio from '@/components/Studio';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import Works from '@/components/Works';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Header from '@/components/Header';

const BalloonsPartyHeaven = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="bg-white text-neutral-800">
      {/* Navigation */}
      <Header />

      {/* Hero Section */}
      <Hero scrollProgress={scrollProgress}/>

      {/* Philosophy Statement */}
      <About />

      {/* Signature Works */}
      <Works />

      {/* Gallery */}
      <Gallery />

      {/* Services */}
      <Services />

      {/* The Studio */}
      <Studio />

      {/* YouTube/Education */}
      <YoutubeShowcase />

      {/* Contact */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default BalloonsPartyHeaven;