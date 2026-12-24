<h1 align="center">Adam Dani · Portfolio</h1>

<p align="center">
  <a href="https://adamdani1.github.io/"><img src="https://img.shields.io/badge/Visiter_mon_portfolio-1B3FCC?style=for-the-badge&amp;logo=githubpages&amp;logoColor=white" alt="Visiter mon portfolio"></a>
</p>

<p align="center">
  <strong><a href="https://adamdani1.github.io/">adamdani1.github.io</a></strong> ·
  <a href="https://adamdani1.github.io/#projects">Projets</a> ·
  <a href="https://adamdani1.github.io/#experience">Expérience</a> ·
  <a href="https://adamdani1.github.io/#contact">Me contacter</a>
</p>

[![Accueil du portfolio d’Adam Dani en français](assets/images/portfolio.jpg)](https://adamdani1.github.io/)

Je suis élève ingénieur en **Génie digital et IA en santé** à SUPTECH Santé, à Mohammedia. Je développe des applications d’IA, des interfaces web et des systèmes embarqués. Je cherche un stage ou une collaboration dans tous les secteurs. Ma formation en santé m’aide aussi à comprendre les besoins des équipes médicales.

[CV en français](documents/CV_Adam_Dani_FR.pdf) · [English CV](documents/CV_Adam_Dani_EN.pdf) · [LinkedIn](https://www.linkedin.com/in/adam-dani-96734930b)

## Trois projets à explorer

| Projet | Ce que vous pouvez découvrir sur le site | Technologies du projet |
| --- | --- | --- |
| **MARBIO RAG** | Suivre le parcours d’une question jusqu’à une réponse qui cite le document et la page utilisés. | FastAPI, ChromaDB, Ollama, React |
| **VITATECH** | Examiner en 3D un bracelet connecté et consulter les plans d’assemblage. | Arduino, SolidWorks, capteurs |
| **Stationnement intelligent** | Simuler les entrées et sorties et suivre le nombre de places disponibles. | Proteus, Arduino |

[Découvrir les six projets →](https://adamdani1.github.io/#projects)

## Le site

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-2547C8?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-222222?logo=javascript)
![Three.js](https://img.shields.io/badge/Three.js-111111?logo=threedotjs)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-24292F?logo=githubpages)

Ce dépôt contient le code du portfolio bilingue et ses démonstrations interactives. Le site propose un thème clair et sombre, une galerie de certifications et **Ask Adam**, qui sélectionne des réponses préparées directement dans le navigateur.

<details>
<summary><strong>Lancer le site et modifier son contenu</strong></summary>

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

</details>

## Crédits

Les licences d’Inter, de Playfair Display, de Simple Icons et de Three.js accompagnent les ressources dans `assets/`. Le module 3D compilé est chargé à la demande depuis `js/vendor/watch.js`.
