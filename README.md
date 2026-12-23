# Complexe Immofitness Club — site vitrine

Site du Complexe Immofitness Club (Ngousso, Yaoundé). Next.js 15 (App Router), TypeScript strict,
Tailwind CSS v4, next-intl (français par défaut, anglais).

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis remplir les valeurs
npm run dev                  # http://localhost:3000 → redirige vers /fr
```

Autres commandes : `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`, `npm run format`.

## Variables d'environnement

| Variable                      | Obligatoire       | Rôle                                                                                                                                   |
| ----------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`        | oui en production | URL publique sans `/` final (canonical, hreflang, sitemap, Open Graph). Figée au build.                                                |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | recommandé        | Numéro WhatsApp, chiffres seulement (ex. `237698764072`). Figé au build. Sans valeur : repli sur le premier numéro connu, à confirmer. |
| `AFFLUENCE_API_URL`           | non               | V2 : API de l'application de gestion. Le site appelle `${AFFLUENCE_API_URL}?salle=<slug>`. Vide : affluence simulée selon l'heure.     |
| `RESEND_API_KEY`              | oui en production | Clé [Resend](https://resend.com) pour envoyer les formulaires (séance d'essai, contact).                                               |
| `CONTACT_EMAIL`               | oui en production | Adresse qui reçoit les demandes.                                                                                                       |
| `MAIL_FROM`                   | recommandé        | Expéditeur vérifié dans Resend, ex. `Complexe Immofitness Club <site@immo-fit.net>`.                                                   |

Sans `RESEND_API_KEY` / `CONTACT_EMAIL` : en développement, les messages s'affichent dans la console ;
en production, l'envoi échoue volontairement et le visiteur est invité à écrire sur WhatsApp
(aucune demande n'est perdue en silence). L'envoi passe par Resend ; SMTP n'est pas branché.

## Où sont les données

Toutes les pages lisent `src/lib/api.ts` (`getPlans`, `getClasses`, `getSalles`, `getSalle`,
`getPrestations`, `getAffluence`, `getSiteInfo`). Aucun composant n'importe directement `src/data/*`.

- `src/data/salles.ts` : salles (ajouter une entrée suffit : accueil, planning, pages salles, sitemap, JSON-LD suivent).
- `src/data/forfaits.ts` : forfaits. `prixFcfa: null` affiche `[À COMPLÉTER]`.
- `src/data/cours.ts` : planning **fictif** (4 cours du lundi au samedi, 1 le dimanche).
- `src/data/bienEtre.ts` : prestations bien-être.
- `src/data/site.ts` : e-mail, réseaux sociaux, liens des applications, lien de réservation des appartements (`null` = `[À COMPLÉTER]`, liens désactivés).
- `src/messages/fr.json` et `en.json` : tous les textes d'interface.

### Passer à l'API (V2)

Remplacer le corps des fonctions de `src/lib/api.ts` par des appels à l'API de l'application de gestion,
en gardant les mêmes types (`src/lib/types.ts`). L'affluence est déjà prête : il suffit de définir
`AFFLUENCE_API_URL`. Réponse attendue :

```json
{
  "salle": "ngousso",
  "personnes": 42,
  "capacite": 120,
  "niveau": "moyen",
  "majA": "2026-01-01T07:30:00Z",
  "ouvert": true
}
```

## Points d'API

- `GET /api/affluence?salle=ngousso` : affluence en direct (404 si salle inconnue, 503 si l'API amont ne répond pas).
- `GET /api/og?locale=fr` : image d'aperçu des liens partagés.

## Déploiement

### Docker (VPS)

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://immo-fit.net \
  --build-arg NEXT_PUBLIC_WHATSAPP_NUMBER=237698764072 \
  -t immo-fitness-club .

docker run -d --name immo-site -p 3000:3000 --restart unless-stopped \
  -e RESEND_API_KEY=... -e CONTACT_EMAIL=... -e MAIL_FROM="Complexe Immofitness Club <site@immo-fit.net>" \
  immo-fitness-club
```

### Nginx (devant le conteneur)

```nginx
server {
  server_name immo-fit.net;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
  location /_next/static/ {
    proxy_pass http://127.0.0.1:3000;
    expires 1y;
    add_header Cache-Control "public, immutable";
  }
}
```

Les en-têtes `X-Forwarded-For` / `X-Real-IP` servent à la limite de débit des formulaires
(5 envois / 10 min par IP, en mémoire : valable pour une seule instance).

### Vercel

Importer le dépôt, définir les variables ci-dessus. `output: "standalone"` est ignoré par Vercel.
La limite de débit en mémoire y est peu efficace (instances multiples) : prévoir un stockage partagé si besoin.

## Contenus à obtenir du client

Logo SVG · photos (WebP ≤ 200 Ko dans `public/images`, puis `photos` de la salle) · tarifs · autres salles ·
coachs · numéro WhatsApp officiel · e-mail · liens Facebook / YouTube / Instagram · lien de réservation des
appartements · coordonnées GPS (`geo` de la salle, ajoutées automatiquement au JSON-LD) · nom de domaine ·
mentions légales · capacité réelle de la salle (valeur fictive : 120) · photo du tapis de course en meilleure
résolution (voir ci-dessous).

## Tapis de course de l'accueil

Photo détourée sur fond transparent : `public/images/tapis-de-course.png` (529 × 559 px). Elle est mise en
scène en 3D par CSS (oscillation lente, inclinaison à la souris) et des lignes défilent sur la surface du
tapis.

- La photo actuelle est trop petite pour les écrans haute définition des ordinateurs : en fournir une d'au
  moins 1 100 px de large, sur fond transparent, avec le même cadrage, et s'assurer d'avoir le droit de
  l'utiliser (photo de la salle ou image fournie par le fournisseur).
- Même cadrage, meilleure résolution : remplacer le fichier et mettre à jour sa taille (`PHOTO`) dans
  `src/components/home/Treadmill3D.tsx`. Rien d'autre à changer.
- Cadrage différent : reprendre aussi les quatre coins de la surface du tapis (`BELT`), mesurés sur
  l'image ramenée à 529 px de large, et la hauteur `559px` des classes `.tm-*` de `src/app/globals.css`.
