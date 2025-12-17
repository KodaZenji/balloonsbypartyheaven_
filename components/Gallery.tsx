      import Image from 'next/image';
       
export default function Gallery() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-12 sm:mb-20">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light mb-4 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
            Gallery
          </h2>
          <p className="text-neutral-500 font-light tracking-wide">More moments of artistry</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {[
            { img: '/custom-bouquet.jpg', title: 'Custom Bouquets' },
            { img: '/event-2.webp', title: 'Event Details' },
            { img: '/event-4.webp', title: 'Celebration Moments' },
            { img: '/event-5.webp', title: 'Guest Experiences' },
            { img: '/event-6.webp', title: 'Evening Ambiance' },
            { img: '/number-balloons.webp', title: 'Milestone Designs' },
            // { img: '/organic designs.webp', title: 'Organic Arrangements' }
          ].map((item, idx) => (
            <div key={idx} className="group overflow-hidden relative h-44 sm:h-56 md:h-64">
              <Image
                src={item.img}
                alt={item.title}
                className="object-cover transition-transform duration-700 group-hover:scale-110 w-full h-full"
                width={800}
                height={600}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-700 flex items-end justify-start p-4 sm:p-6">
                <h3 className="text-white text-sm sm:text-lg font-light tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}