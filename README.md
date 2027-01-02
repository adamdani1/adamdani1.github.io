<h1 align="center">Adam Dani · Portfolio</h1>

<p align="center">
  <a href="https://adamdani1.github.io/"><img src="assets/images/visit.svg" alt="Visiter mon portfolio"></a>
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

![HTML5, CSS, JavaScript, Three.js et GitHub Pages](assets/images/stack.svg)

Le portfolio est disponible en français, en anglais, en espagnol et en arabe. Le choix de langue est mémorisé dans le navigateur. La version arabe utilise une mise en page de droite à gauche et la police Noto Naskh Arabic hébergée dans ce dépôt. Les CV restent disponibles en français et en anglais. Le site propose un thème clair et sombre, une galerie de certifications et **Ask Adam**, qui sélectionne des réponses préparées directement dans le navigateur.

<details>
<summary><strong>Lancer le site et modifier son contenu</strong></summary>

## Aperçu local

Depuis la racine du dépôt, lancer `python -m http.server 8000 --bind 127.0.0.1` et ouvrir [localhost:8000](http://localhost:8000/). Aucune compilation requise. Utiliser un serveur local pour charger les icônes SVG externes.

## Où modifier le contenu

| Élément | Fichiers |
| --- | --- |
| Structure des rubriques et textes anglais | `index.html` |
| Traductions et textes animés | `js/translations.js` et `js/locales.js` |
| Certificats, chemins des CV et adresse des brouillons | `js/config.js` |
| Identifiant public Web3Forms pour l’envoi direct | Champ `access_key` de `index.html` |
| Carrousel et fiches de certifications | `js/certificates.js` et `assets/certificates/` |
| Navigation, projets et formulaire | `js/interactions.js` |
| Réponses d’Ask Adam | `js/knowledge.js` |
| Démonstrations et visualisations | `js/lab.js`, `js/metrics.js` et `js/depth.js` |
| Thèmes et mise en page | `css/` |
| Logos, images, icônes et polices | `assets/` |
| CV imprimables | `documents/` |

Pour remplacer un CV, mettre à jour le PDF et son aperçu dans `assets/images/`. Pour changer les coordonnées, vérifier également les liens dans le HTML et les réponses d’Ask Adam.

## Publication

GitHub Pages publie la branche `main` depuis la racine. Avant une mise à jour, vérifier les quatre langues, les thèmes clair et sombre, les liens des CV et l’affichage mobile.

## Formulaire de contact

Le bouton « Envoyer le message » transmet le formulaire à [Web3Forms](https://docs.web3forms.com/getting-started/installation). Le champ `access_key` contient l’identifiant public du formulaire. Ne jamais y placer un mot de passe ou un jeton privé. Pour changer de destinataire, modifier aussi la configuration dans Web3Forms. L’écran de remerciement indique que le service a accepté le message. Vérifier la réception dans la boîte de destination après un changement de configuration.

« Préparer un e-mail » permet d’ouvrir un brouillon dans Gmail, Outlook ou l’application de messagerie de l’appareil. Le visiteur peut y relire et envoyer lui-même son message. Pour les textes longs, le bouton « Copier le message » permet de transférer le texte intégral. En cas de panne, les champs restent disponibles tant que la page est ouverte.

L’ouverture locale en `file://` ou l’absence d’identifiant active uniquement les brouillons. Pour tester l’envoi réel, utiliser le site publié avec un message de test identifiable.

</details>

## Crédits

Les licences d’Inter, de Playfair Display, de Noto Naskh Arabic, de Simple Icons et de Three.js accompagnent les ressources dans `assets/`. Le module 3D compilé est chargé à la demande depuis `js/vendor/watch.js`.
