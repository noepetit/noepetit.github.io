# Portfolio — Noé Petit

Portfolio personnel, en ligne sur **https://noepetit.github.io**.

Site statique en HTML, CSS et JavaScript natifs, sans framework ni outil de build.

## Pages

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Projets | `projets.html` |
| Fiche « Escape game cybersécurité » | `projets/sae-but-2.html` |
| Fiche « MagicSanta » | `projets/magicsanta.html` |
| Démo « Roulette en Python » | `projets/roulette.html` |
| Compétences | `competences.html` |
| À propos | `a-propos.html` |
| Contact | `contact.html` |
| Page d'erreur | `404.html` (servie par GitHub Pages pour toute adresse inconnue, liens absolus) |

## Organisation

```
assets/
├── css/
│   ├── base.css         variables (couleurs, polices, espacements), reset, typographie
│   ├── layout.css       en-tête, menu, pied de page, grilles, responsive
│   ├── components.css   boutons, cartes, badges, fil d'Ariane, captures
│   └── pages.css        ajustements propres à certaines pages
├── demos/
│   └── roulette.json    enregistrement d'une vraie partie (texte + horodatage)
├── js/
│   ├── nav.js           menu mobile (le site reste utilisable sans JavaScript)
│   └── terminal-player.js  lecteur de la démo enregistrée
├── img/
│   ├── icones/          logos des liens de contact
│   └── projets/         captures d'écran des projets
└── docs/
    └── CV_Noe_Petit.pdf
```

## Ajouter une capture d'écran

1. Déposer l'image dans `assets/img/projets/`.
2. Dans la fiche du projet, remplacer le bloc `<div class="screenshot-placeholder">…</div>`
   par `<img src="../assets/img/projets/NOM.png" alt="Description de la capture" loading="lazy">`.

## Tester en local

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.
