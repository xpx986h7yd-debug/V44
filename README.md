# Night Vision — V4.1.1 (mod)

Projet Vite + React + Tailwind, prêt pour GitHub & Vercel, intégrant :
- Logo en haut à gauche **pleine hauteur du hero**
- **Formulaire de contact** avec champs demandés (nom & prénom combinés, fonction, téléphone *obligatoire*, capacité *numérique*, email, message)
- **Envoi email** via function serverless `/api/contact` (3 destinataires)
- **Suppression** du texte « IMMERSION LIVE NIGHT VISION • LUMIÈRE ROUGE • EXPÉRIENCE PREMIUM »
- Vignette **« Immersion Live »** agrandie d’environ **+25%**

## Démarrage local
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Déploiement sur Vercel
1. Poussez ce repo sur GitHub (ou importez-le via Vercel).
2. Sur Vercel (Project Settings → Environment Variables), ajoutez :
   - `SMTP_HOST`
   - `SMTP_PORT` (ex: `587`)
   - `SMTP_USER`
   - `SMTP_PASS`
   - `FROM_EMAIL` (optionnel, sinon `SMTP_USER` sera utilisé)
3. Déployez. L’API d’envoi d’email est accessible à `POST /api/contact`.

## Chemins utiles
- `src/components/Hero.jsx` : logo pleine hauteur (absolu), plus de tagline.
- `src/components/Contact.jsx` : formulaire et validations, envoi vers `/api/contact`.
- `src/components/Features.jsx` : carte « Immersion Live » agrandie.
- `public/assets/logo.svg` : logo (remplacez par votre SVG).
- `api/contact.js` : fonction d’envoi Nodemailer (serverless Vercel).
- `vercel.json` : config Vercel (static + fonctions Node).

---

✳️ Remplacez `public/assets/logo.svg` par **votre** logo officiel pour l’affichage fidèle.
