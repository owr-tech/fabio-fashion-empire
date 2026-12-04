# Fabio Fashion Empire — site web (phase 1 : site vitrine)

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4. Bilingue FR/EN (`/fr`, `/en`), responsive.

## Lancer
```bash
npm install
npm run dev      # http://localhost:3000 (redirige vers /fr)
npm run build && npm start
```

## Déploiement et partage
- Le workflow `.github/workflows/deploy.yml` déploie sur Cloudflare depuis `main`. Il utilise le secret `CLOUDFLARE_API_TOKEN` de l'environnement GitHub `DEPLOYMENT` et le secret de dépôt `CLOUDFLARE_ACCOUNT_ID`.
- Les aperçus WhatsApp utilisent les métadonnées Open Graph et les images `public/img/fabio-fashion-og-fr.jpg` / `public/img/fabio-fashion-og-en.jpg`. Définir la variable GitHub Actions `NEXT_PUBLIC_SITE_URL` sur l'URL HTTPS publique du site afin de générer des liens absolus corrects. Après le premier déploiement, utiliser l'URL `workers.dev` affichée par Cloudflare, définir cette variable, puis relancer le workflow.

## Où modifier le contenu
- `lib/data.ts` : masterclass (dates, lieux, prix), coupes du catalogue, formations longues, **coordonnées** (`contact` : WhatsApp, e-mail, réseaux — vides pour l'instant). Les formulaires de réservation et de contact préparent un e-mail via l'application mail de l'utilisateur ; renseigner `contact.email` pour les activer.
- `lib/dict.ts` : tous les textes FR et EN.
- `app/globals.css` : palette rouge, blanc et noir.

## À vérifier avec le client (données reçues)
1. Ouagadougou Édition 1 : « 9 au 14 novembre » sans année. Saisi comme **2025** (l'Édition 2 est en juin 2026).
2. Abidjan « Édition 2 » apparaît deux fois (23–28 nov. et 30 nov.–5 déc. 2026) : doublon ou Édition 3 ?
3. Pourcentages de réduction : 80 000 au lieu de 120 000 = -33 % (indiqué -40 %) ; 90 000 au lieu de 150 000 = -40 % (indiqué -30 %). Ils semblent inversés, donc **non affichés** pour l'instant.
4. Le statut (à venir / en cours / terminée) est calculé automatiquement d'après les dates.

## Feuille de route
- **Phase 1 (fait)** : vitrine, masterclass, académie, catalogue, page vidéos (présentation), contact.
- **Phase 2** : plateforme vidéo (parcours > chapitres, accès gratuit / premium). Hébergement vidéo externe recommandé (Mux, Bunny Stream ou Vimeo), comptes utilisateurs.
- **Phase 3** : réservation d'une masterclass + paiement Mobile Money + confirmation. Il faut un agrégateur qui couvre **Togo, Burkina Faso, Côte d'Ivoire et RD Congo** (FedaPay ne liste pas la RD Congo ; pawaPay couvre le Burkina avec Orange et Moov, couverture des autres pays à confirmer).
- **Phase 4** : marketplace des coupes.
