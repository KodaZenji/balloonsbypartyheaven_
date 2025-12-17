      import { Instagram, Youtube, Mail } from 'lucide-react';
       
export default function Contact() {
  return (
    <section id="contact" className="py-12 sm:py-20 px-4 md:px-8">
      <div className="max-w-3xl mx-auto w-full text-center space-y-8 sm:space-y-12">
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-light mb-3 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
            Commission an Installation
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-neutral-600 font-light tracking-wide">
            Let&apos;s create something extraordinary together
          </p>
        </div>

        <button className="px-6 sm:px-10 py-3 sm:py-4 border border-amber-600 text-amber-600 tracking-widest text-sm sm:text-base font-light hover:bg-amber-600 hover:text-white transition-all duration-500 group rounded-md">
          <span className="flex items-center gap-3 justify-center">
            <Mail className="w-4 h-4" />
            BOOK A CONSULTATION
          </span>
        </button>

        <div className="flex justify-center gap-6 pt-8">
          <a href="#" className="text-neutral-400 hover:text-amber-600 transition-colors duration-500">
            <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
          <a href="#" className="text-neutral-400 hover:text-amber-600 transition-colors duration-500">
            <Youtube className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}