export default function About() {
  return (
    <section className="py-12 sm:py-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto text-center space-y-8 sm:space-y-12">
        <div className="w-20 sm:w-24 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto" />
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-light leading-relaxed" style={{ fontFamily: 'Playfair Display, serif' }}>
          We compose with air and light,<br />
          creating ephemeral sculptures<br />
          that transform spaces into art.
        </h2>
        <div className="w-20 sm:w-24 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto" />
      </div>
    </section>
  );
}