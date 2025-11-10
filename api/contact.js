import nodemailer from 'nodemailer'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { name, role, phone, capacity, email, message } = req.body || {}

  if (!name || !phone) {
    return res.status(400).json({ error: 'Champs requis manquants' })
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  const toRecipients = [
    'contact@nightvisionclub.com',
    'marco@nightvisionclub.com',
    'gaetan@nightvisionclub.com',
  ]

  const html = `
    <h2>Nouvelle demande via la fiche contact</h2>
    <ul>
      <li><b>Nom & Prénom:</b> ${name}</li>
      <li><b>Fonction occupée:</b> ${role || '-'}</li>
      <li><b>Téléphone:</b> ${phone}</li>
      <li><b>Capacité:</b> ${capacity || '-'}</li>
      <li><b>Email:</b> ${email || '-'}</li>
    </ul>
    <p><b>Message:</b><br/>${(message || '').replace(/\n/g, '<br/>')}</p>
  `

  try {
    await transporter.sendMail({
      from: `"Night Vision Site" <${process.env.FROM_EMAIL || process.env.SMTP_USER}>`,
      to: toRecipients.join(','),
      subject: 'NOUVEAU FORMULAIRE — Night Vision',
      html,
    })
    res.status(200).json({ ok: true })
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Envoi échoué' })
  }
}
