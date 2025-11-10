import { useState } from 'react'

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    role: '',
    phone: '',
    capacity: '',
    email: '',
    message: ''
  })
  const [status, setStatus] = useState(null)

  function update(k, v) {
    setForm(s => ({ ...s, [k]: v }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setStatus('pending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (res.ok) {
        setStatus('ok')
        setForm({ name: '', role: '', phone: '', capacity: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch (e) {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-xl">
      <div>
        <label className="block mb-1">Nom & Prénom</label>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
          className="w-full border border-white/20 bg-black/30 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-white/40"
          placeholder="Nom Prénom"
        />
      </div>

      <div>
        <label className="block mb-1">Fonction occupée</label>
        <input
          type="text"
          value={form.role}
          onChange={(e) => update('role', e.target.value)}
          className="w-full border border-white/20 bg-black/30 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-white/40"
          placeholder="Ex: Responsable évènementiel"
        />
      </div>

      <div>
        <label className="block mb-1">Téléphone (obligatoire)</label>
        <input
          type="tel"
          required
          pattern="^[0-9+() .-]{6,}$"
          value={form.phone}
          onChange={(e) => update('phone', e.target.value)}
          className="w-full border border-white/20 bg-black/30 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-white/40"
          placeholder="+33 6 12 34 56 78"
        />
      </div>

      <div>
        <label className="block mb-1">Capacité (en chiffres)</label>
        <input
          type="number"
          min={0}
          inputMode="numeric"
          value={form.capacity}
          onChange={(e) => update('capacity', e.target.value)}
          className="w-full border border-white/20 bg-black/30 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-white/40"
          placeholder="Ex: 250"
        />
      </div>

      <div>
        <label className="block mb-1">Email</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          className="w-full border border-white/20 bg-black/30 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-white/40"
          placeholder="votre@email.com"
        />
      </div>

      <div>
        <label className="block mb-1">Message</label>
        <textarea
          rows={5}
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          className="w-full border border-white/20 bg-black/30 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-white/40"
          placeholder="Votre message"
        />
      </div>

      <button
        type="submit"
        className="rounded-xl px-6 py-3 font-semibold border border-white/30 hover:bg-white hover:text-black transition"
      >
        Envoyer
      </button>

      {status === 'pending' && <p className="opacity-70">Envoi en cours…</p>}
      {status === 'ok' && <p className="text-green-400">Message envoyé ✅</p>}
      {status === 'error' && <p className="text-red-400">Erreur d’envoi ❌</p>}
    </form>
  )
}
