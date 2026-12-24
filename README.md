# Adam Dani · Portfolio

[Voir le portfolio](https://adamdani1.github.io/) · [Projets](https://adamdani1.github.io/#projects) · [Contact](https://adamdani1.github.io/#contact)

Portfolio bilingue présentant mes projets en intelligence artificielle, développement web et systèmes embarqués, ainsi que mon parcours en génie digital et IA en santé.

## Aperçu local

Depuis la racine du dépôt, lancer `python -m http.server 8000 --bind 127.0.0.1` et ouvrir [localhost:8000](http://localhost:8000/). Aucune compilation requise. Utiliser un serveur local pour charger les icônes SVG externes.

## Où modifier le contenu

| Élément | Fichiers |
| --- | --- |
| Structure des rubriques et textes anglais | `index.html` |
| Traductions et textes animés | `js/translations.js` |
| Certificats, chemins des CV et adresse du formulaire | `js/config.js` |
| Carrousel et fiches de certifications | `js/certificates.js` et `assets/certificates/` |
| Navigation, projets et formulaire | `js/interactions.js` |
| Réponses d’Ask Adam | `js/knowledge.js` |
| Démonstrations et visualisations | `js/lab.js`, `js/metrics.js` et `js/depth.js` |
| Thèmes et mise en page | `css/` |
| Logos, images, icônes et polices | `assets/` |
| CV imprimables | `documents/` |

Pour remplacer un CV, mettre à jour le PDF et son aperçu dans `assets/images/`. Pour changer les coordonnées, vérifier également les liens dans le HTML et les réponses d’Ask Adam.

## Publication

GitHub Pages publie la branche `main` depuis la racine. Avant une mise à jour, vérifier les deux langues, les thèmes clair et sombre, les liens des CV et l’affichage mobile.

Le formulaire utilise FormSubmit. Un changement de domaine peut nécessiter une validation par e-mail. Aucun secret ne doit être ajouté au code du site.

## Crédits

Les licences d’Inter, de Playfair Display, de Simple Icons et de Three.js accompagnent les ressources dans `assets/`. Le module 3D compilé est chargé à la demande depuis `js/vendor/watch.js`.
