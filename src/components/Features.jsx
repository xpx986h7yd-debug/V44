export default function Features() {
  return (
    <section id="features" className="py-16">
      <h2 className="text-3xl md:text-4xl font-bold mb-10">Nos propositions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Immersion Live - enlarged by ~25% via scale */}
        <div className="relative p-6 rounded-2xl border border-white/10 hover:border-white/30 transition transform md:scale-110 lg:scale-125 origin-top-left">
          <h3 className="text-2xl font-semibold mb-2">Immersion Live</h3>
          <p className="opacity-80">
            Une scénographie rouge immersive pour vos événements.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-white/10 hover:border-white/30 transition">
          <h3 className="text-2xl font-semibold mb-2">Distributeur Lunettes</h3>
          <p className="opacity-80">
            Vente automatisée de lunettes décoratives, paiement sans contact.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-white/10 hover:border-white/30 transition">
          <h3 className="text-2xl font-semibold mb-2">Expérience Premium</h3>
          <p className="opacity-80">
            Habillage de marque, visuels fumée, et intégrations sur mesure.
          </p>
        </div>
      </div>
    </section>
  )
}
