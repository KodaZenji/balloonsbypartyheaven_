import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-6 flex justify-between items-center">
        <div className="text-lg md:text-xl tracking-widest font-light">PARTY HEAVEN</div>

        <div className="hidden md:flex gap-8 text-sm tracking-wide font-light">
          <a href="#works" className="hover:text-amber-600 transition-colors duration-500">Works</a>
          <a href="#studio" className="hover:text-amber-600 transition-colors duration-500">Studio</a>
          <a href="#contact" className="hover:text-amber-600 transition-colors duration-500">Contact</a>
        </div>

        <button
          className="md:hidden p-2 rounded-md"
          aria-label="Toggle menu"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden bg-white/95 border-t border-neutral-200/50 transition-max-h duration-300 overflow-hidden ${open ? 'max-h-40' : 'max-h-0'}`}>
        <div className="px-4 py-4 flex flex-col gap-3 text-base tracking-wide font-light">
          <a href="#works" onClick={() => setOpen(false)} className="hover:text-amber-600 transition-colors">Works</a>
          <a href="#studio" onClick={() => setOpen(false)} className="hover:text-amber-600 transition-colors">Studio</a>
          <a href="#contact" onClick={() => setOpen(false)} className="hover:text-amber-600 transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
}