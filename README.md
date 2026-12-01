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
