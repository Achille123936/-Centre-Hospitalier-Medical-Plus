# Centre Hospitalier Medical Plus

## Plateforme Web Moderne et Professionnelle

### Description

Le **Centre Hospitalier Medical Plus** est une plateforme web statique moderne, professionnelle et responsive, developpee exclusivement avec **HTML5, CSS3 et JavaScript (DOM)**. Ce projet ne necessite aucun backend ni base de donnees.

### Pages du Site (16 pages)

| # | Page | Fichier | Description |
|---|------|---------|-------------|
| 1 | Accueil | `index.html` | Slider, services, statistiques, temoignages |
| 2 | A propos | `a-propos.html` | Presentation, mission, vision, valeurs, histoire, infrastructures, equipes, galerie, temoignages |
| 3 | Consultation | `consultation.html` | Service de consultation generale et specialisee |
| 4 | Urgence | `urgence.html` | Service d'urgence 24h/24 |
| 5 | Chirurgie | `chirurgie.html` | Service de chirurgie generale et specialisee |
| 6 | Sonographie | `sonographie.html` | Service d'imagerie ultrasonore |
| 7 | Pediatrie | `pediatrie.html` | Service de sante pour enfants |
| 8 | Pharmacie | `pharmacie.html` | Service pharmacie interne |
| 9 | Laboratoire | `laboratoire.html` | Service d'analyses medicales |
| 10 | Radiologie | `radiologie.html` | Service d'imagerie medicale |
| 11 | Orthophonie | `orthophonie.html` | Service de reeducation du langage |
| 12 | Orthopedie | `orthopedie.html` | Service de pathologies osseuses |
| 13 | Medecins | `medecins.html` | Annuaire de l'equipe medicale |
| 14 | Galerie | `galerie.html` | Galerie de 24 photos avec filtres |
| 15 | Actualites | `actualites.html` | Articles et nouvelles de l'hopital |
| 16 | Contact | `contact.html` | Formulaire de contact |
| 17 | Rendez-vous | `rendez-vous.html` | Systeme de prise de RDV simule |

### Structure du Projet

```
hopital-medical-plus/
|-- index.html                    # Page d'accueil
|-- a-propos.html                 # Page a propos (riche)
|-- consultation.html             # Service consultation
|-- urgence.html                  # Service urgence
|-- chirurgie.html                # Service chirurgie
|-- sonographie.html              # Service sonographie
|-- pediatrie.html                # Service pediatrie
|-- pharmacie.html                # Service pharmacie
|-- laboratoire.html              # Service laboratoire
|-- radiologie.html               # Service radiologie
|-- orthophonie.html              # Service orthophonie
|-- orthopedie.html               # Service orthopedie
|-- medecins.html                 # Equipe medicale
|-- galerie.html                  # Galerie photos
|-- actualites.html               # Actualites
|-- contact.html                  # Contact
|-- rendez-vous.html              # Prise de rendez-vous
|-- README.md                     # Ce fichier
|-- CH-Medical-Plus.docx          # Documentation Word
|
|-- css/
|   |-- style.css                 # Styles principaux (~1200 lignes)
|   |-- animations.css            # Animations CSS
|   |-- responsive.css            # Styles responsives
|   |-- dark-mode.css             # Mode sombre
|
|-- js/
|   |-- main.js                   # Script principal (navigation, DOM, formulaires, galerie)
|   |-- slider.js                 # Slider d'accueil
|   |-- dark-mode.js              # Gestion du mode sombre
|   |-- appointment.js            # Systeme de rendez-vous
|
|-- img/
    |-- banners/                  # Bannieres de pages (20 images)
    |-- services/                 # Images des services (15 images)
    |-- equipe/                   # Portraits de l'equipe (16 images)
    |-- infrastructures/          # Photos d'infrastructures (21 images)
    |-- galerie/                  # Galerie complete (24 images)
    |-- icons/                    # Icones
```

### Fonctionnalites Principales

- **Slider d'accueil** : 4 slides avec controles, points, fleches et support tactile (swipe)
- **Navigation responsive** : Menu desktop avec dropdown + menu hamburger mobile
- **Mode sombre** : Basculement avec sauvegarde de la preference (localStorage)
- **Animations au scroll** : Fade, zoom, slide via Intersection Observer
- **Compteurs animes** : Statistiques qui s'incrementent au defilement
- **Galerie avec filtres** : 24 images filtrables par categorie + lightbox
- **Formulaire de contact** : Validation JavaScript, feedback toast
- **Systeme de rendez-vous** : Formulaire multi-etapes avec choix de medecin et creneaux horaires
- **Retour en haut** : Bouton apparaissant au defilement
- **Parallaxe** : Effet de parallaxe sur les bannieres
- **Donnees en memoire** : Rendez-vous stockes dans localStorage

### Technologies Utilisees

- **HTML5** : Structure semantique des pages
- **CSS3** : Variables CSS, Grid, Flexbox, animations, media queries
- **JavaScript (ES5+)** : Manipulation du DOM, Intersection Observer, localStorage
- **SVG** : Images vectorielles placeholder

### Installation

1. Dezipper le fichier `hopital-medical-plus.zip`
2. Ouvrir le fichier `index.html` dans un navigateur web
3. Naviguer librement entre les pages

### Compatibilite

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+
- Navigateurs mobiles modernes

### Auteur

Projet realise pour le Centre Hospitalier Medical Plus.