# Laetitia & Damien

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # nécessite un hébergement Node (Vercel…) pour /api/rsvp
```

Formulaire : envoi des réponses par Gmail SMTP (`app/api/rsvp`). Créer `.env.local` :

```bash
GMAIL_USER=votre@gmail.com
GMAIL_APP_PASSWORD=mot_de_passe_application_16_caracteres   # myaccount.google.com/apppasswords
RSVP_TO=adresse_qui_recoit_les_reponses@example.com
```
