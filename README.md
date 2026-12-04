# Site de cours — Dr. Hichem Cheriet (ENS Relizane)

Français par défaut, avec arabe et anglais. Hébergé sur Netlify : https://hicheriet.netlify.app

## Publier
Le site est en ligne à **https://hicheriet.netlify.app**. Netlify le redéploie automatiquement à chaque modification de la branche `main` du dépôt `hichemcher/teaching` (y compris les ajouts faits depuis l'Espace enseignant).

## Mode édition (ajouter des documents depuis le site)
1. GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
2. Repository access : *Only select repositories* → choisissez le dépôt du site.
3. Permissions : **Contents → Read and write**. Copiez le jeton.
4. Sur le site, cliquez en bas sur **Espace enseignant**, entrez `utilisateur/dépôt` et le jeton.
5. Vous pouvez alors ajouter/supprimer des modules et des documents. Chaque action est enregistrée dans le dépôt (Netlify met le site public à jour en ~1 minute).

Le jeton n'est gardé que dans l'onglet ouvert. Ne le partagez jamais et ne l'écrivez pas dans les fichiers du site.

## Autres réglages
- Votre e-mail : `CONFIG.email` en haut de `app.js`.
- Couleurs : variables au début de `style.css`.

## Catégories
Les catégories sont définies par `TYPES` en haut de la section 2 de `app.js` : cours, td, corr (corrigés), tp, exam, resume (fiches), video (vidéos et liens). Pour en ajouter une : ajoutez sa clé dans `TYPES`, puis son nom (pluriel) et son nom au singulier (`k`) dans les trois langues de `T`. Une catégorie vide est masquée pour les visiteurs.
Dans l'Espace enseignant, un document peut aussi être un lien externe (vidéo, site) au lieu d'un fichier.

## Chapitres
Chaque module contient des chapitres ; cliquer sur « + » ouvre le chapitre et affiche ses cours, TD, corrigés, TP… Dans l'Espace enseignant : *Ajouter un chapitre*, puis *Ajouter un document* dans le chapitre (avec une date « visible à partir du » facultative, un lien externe possible). Le bouton *Annonce* affiche un bandeau en haut du site. Chaque chapitre a un lien direct (🔗). Attention : la date de visibilité masque seulement le lien ; le fichier reste dans le dépôt public.
