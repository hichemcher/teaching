# Site de cours — Dr. Hichem Cheriet (ENS Relizane)

Français par défaut, avec arabe et anglais. Hébergé sur GitHub Pages.

## Publier
1. Créez un dépôt GitHub (ex. `mes-cours`) et envoyez tous ces fichiers (dossier `files/` inclus).
2. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
3. Le site est en ligne à `https://VOTRE-UTILISATEUR.github.io/mes-cours/`.

## Mode édition (ajouter des documents depuis le site)
1. GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
2. Repository access : *Only select repositories* → choisissez le dépôt du site.
3. Permissions : **Contents → Read and write**. Copiez le jeton.
4. Sur le site, cliquez en bas sur **Espace enseignant**, entrez `utilisateur/dépôt` et le jeton.
5. Vous pouvez alors ajouter/supprimer des modules et des documents. Chaque action est enregistrée dans le dépôt (le site public se met à jour en ~1 minute).

Le jeton n'est gardé que dans l'onglet ouvert. Ne le partagez jamais et ne l'écrivez pas dans les fichiers du site.

## Autres réglages
- Votre e-mail : `CONFIG.email` en haut de `app.js`.
- Couleurs : variables au début de `style.css`.
