export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Logo top-left taking full hero height */}
      <img
        src="/assets/logo.svg"
        alt="Night Vision"
        className="absolute left-0 top-0 h-full w-auto object-contain pointer-events-none select-none"
      />

      {/* Hero content */}
      <div className="text-center px-6 md:px-10 lg:px-14">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          NIGHT VISION
        </h1>
        <p className="mt-4 text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
          Expériences immersives & distributeurs automatisés de lunettes décoratives.
        </p>
        <a
          href="#contact"
          className="inline-block mt-8 border border-white/30 rounded-xl px-6 py-3 hover:bg-white hover:text-black transition"
        >
          Nous contacter
        </a>
      </div>

      {/* Background visual placeholder */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/30 to-black/70"
      />
    </section>
  )
}
