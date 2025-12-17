'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function Works() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([false, false, false, false]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute('data-idx'));
          if (!isNaN(idx)) {
            setVisibleItems((prev) => {
              const next = [...prev];
              next[idx] = entry.isIntersecting;
              return next;
            });
          }
        });
      },
      { 
        threshold: 0.2,
        rootMargin: '-50px'
      }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const installations = [
    {
      title: 'Arch Installations',
      type: 'Structural Design',
      desc: 'Custom-crafted balloon arches that frame and define your event space with precision and elegance',
      img: '/arch-installations.jpg'
    },
    {
      title: 'Balloon Walls',
      type: 'Backdrop Design',
      desc: 'Immersive wall installations that create stunning photo opportunities and memorable backdrops',
      img: '/balloon-wall.jpg'
    },
    {
      title: 'Centerpiece Compositions',
      type: 'Table Styling',
      desc: 'Exquisite sculptural arrangements that transform tables into focal points of your celebration',
      img: '/centerpieces.webp'
    },
    {
      title: 'Event Ambiance',
      type: 'Atmospheric Design',
      desc: 'Complete environmental transformations that elevate the mood and elegance of your occasion',
      img: '/event-3.webp'
    }
  ];

  return (
    <section id="works" className="py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12 md:mb-20">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-light mb-4 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
          Signature Works
        </h2>
        <p className="text-neutral-500 font-light tracking-wide">Selected installations</p>
      </div>

      {installations.map((work, idx) => (
        <div 
          key={idx}
          ref={(el) => { itemRefs.current[idx] = el; }}
          data-idx={idx}
          className="flex flex-col md:flex-row items-center justify-center px-4 md:px-8 mb-12 md:mb-32"
        >
          <div className="max-w-6xl w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
              <div
                className="relative overflow-hidden group h-48 sm:h-72 md:h-[70vh]"
                style={{
                  opacity: visibleItems[idx] ? 1 : 0.3,
                  transform: `scale(${visibleItems[idx] ? 1 : 0.95})`,
                  transition: 'opacity 900ms cubic-bezier(0.4, 0, 0.2, 1), transform 900ms cubic-bezier(0.4,0,0.2,1)'
                }}
              >
                <Image
                  src={work.img}
                  alt={work.title}
                  className="object-cover transition-transform duration-700 group-hover:scale-105 w-full h-full"
                  width={1200}
                  height={800}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-700" />
              </div>

              <div
                className="space-y-4 md:space-y-6"
                style={{
                  opacity: visibleItems[idx] ? 1 : 0,
                  transform: `translateX(${visibleItems[idx] ? 0 : 20}px)`,
                  transition: 'opacity 700ms cubic-bezier(0.4,0,0.2,1) 120ms, transform 700ms cubic-bezier(0.4,0,0.2,1) 120ms'
                }}
              >
                <div className="space-y-2">
                  <div className="text-sm tracking-widest text-amber-600 font-light uppercase">
                    {work.type}
                  </div>
                  <h3 className="text-2xl md:text-4xl lg:text-6xl font-light tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {work.title}
                  </h3>
                </div>
                <p className="text-sm md:text-base lg:text-xl text-neutral-600 font-light leading-relaxed">
                  {work.desc}
                </p>
                <div className="w-12 h-px bg-amber-600" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}