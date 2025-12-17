import { Youtube } from 'lucide-react';

export default function YoutubeSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-8 py-16 sm:py-32 bg-neutral-50">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-12 sm:mb-16">
          <Youtube className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-4 sm:mb-6 text-amber-600" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-3 sm:mb-4 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
            Inside the Studio
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-neutral-500 font-light tracking-wide">Process. Technique. Artistry.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {[
            {
              title: 'Create With Me For A 40th Birthday Boat Party',
              videoId: '0y1pJ1L9T0I',
              description: 'Balloon decoration tutorial for a memorable 40th birthday celebration. Watch the creative process unfold.'
            },
            {
              title: 'Organic Balloon Arch Masterclass',
              videoId: 'KtOFlnV3RNs',
              description: 'Learn the techniques behind creating flowing, asymmetric balloon arches. Perfect for weddings and large-scale events.'
            },
            {
              title: 'Sculptural Balloon Design Basics',
              videoId: 'frHwQ-D8Z4U',
              description: 'Master the fundamentals of creating three-dimensional balloon sculptures with professional techniques.'
            }
          ].map((item, i) => (
            <div key={i} className="group">
              <div className="aspect-video bg-neutral-900 mb-4 relative overflow-hidden rounded-lg">
                <iframe
                  src={`https://www.youtube.com/embed/${item.videoId}`}
                  title={item.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-light tracking-wide">{item.title}</h3>
                <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}