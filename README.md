# Site barkey.tech

Site vitrine statique (HTML, CSS, JavaScript) qui présente tes projets.

## Structure

- `index.html` : la page (ne pas modifier en général)
- `style.css` : le design (couleurs, thèmes clair/sombre)
- `script.js` : le fonctionnement (ne pas modifier en général)
- `config.js` : **tes textes, liens et projets**
- `assets/` : tes images (logo, photo, images des projets)

## Mettre ton logo

1. Crée un dossier `assets`.
2. Mets-y ton logo sous le nom `logo.png`.

## Ajouter un projet

1. Ouvre `config.js`.
2. Copie un bloc `{ ... }` dans la liste `PROJECTS`, colle-le à la suite (n'oublie pas la virgule).
3. Change `name`, `description`, `details`, `buttonLabel` et `link`.
4. Pour l'image : mets le fichier dans `assets/` et écris son chemin dans `image` (ex : `"assets/monprojet.png"`).

## Retirer un projet

Supprime son bloc, ou mets `visible: false`.

## Mettre en ligne

1. Envoie tous les fichiers sur ton dépôt GitHub.
2. Dans Hostinger (Gestionnaire de fichiers, dossier `public_html` du domaine barkey.tech), importe les fichiers du site, ou utilise la connexion Git de Hostinger.
3. Attention : ne supprime pas les dossiers des sous-domaines (learn, devisrapide, soladima) s'ils se trouvent dans `public_html`.
