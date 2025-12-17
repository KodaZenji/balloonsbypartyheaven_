export default function Services() {
  return (
    <section className="py-12 sm:py-20 bg-neutral-50">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10 sm:mb-20">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light mb-4 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
            What We Create
          </h2>
          <p className="text-neutral-500 font-light tracking-wide">Designed. Composed. Installed.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {[
            { title: 'Bespoke Installations', desc: 'Custom sculptural works tailored to your vision and space' },
            { title: 'Themed Event Styling', desc: 'Cohesive artistic direction for celebrations of scale' },
            { title: 'Sculptural Commissions', desc: 'Large-format compositions as architectural elements' }
          ].map((service, idx) => (
            <div
              key={idx}
              className="text-center space-y-4 p-6 sm:p-8 hover:bg-white transition-all duration-700 group"
            >
              <div className="w-12 h-px bg-amber-600 mx-auto transition-all duration-700 group-hover:w-24" />
              <h3 className="text-xl sm:text-2xl font-light tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
                {service.title}
              </h3>
              <p className="text-neutral-600 font-light leading-relaxed text-sm sm:text-base">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}