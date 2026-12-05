# Sites

Page d'accueil (GitHub Pages utilisateur) qui liste les sites réalisés : https://vbarbanneau.github.io/

Site statique, sans étape de build : `index.html`, `style.css`, `app.js` (vanilla) et la liste des sites dans `sites.json`. La page est en `noindex` et `robots.txt` interdit l'indexation.

## Voir en local

À la racine du dépôt :

```
python -m http.server
```

puis ouvrir http://localhost:8000/ (la page lit `sites.json` : elle ne s'affiche pas en ouvrant directement le fichier).

## Ajouter un site

1. **Une entrée dans `sites.json`**, à la suite des autres (l'ordre du fichier est l'ordre des cartes) :

   | Champ | Rôle |
   |---|---|
   | `slug` | identifiant court, aussi nom de la vignette |
   | `name` | nom affiché sur la carte |
   | `label` | petite étiquette, par exemple `Concept · Hôtel 5★ · Paris 17e` |
   | `description` | une à deux phrases, exactes |
   | `url` | adresse publique du site |
   | `image` | chemin de la vignette, par exemple `assets/<slug>.webp` |
   | `accent` | couleur du filet et de la pastille (hexadécimal) |

2. **Une vignette** dans `assets/` : capture de l'accueil du site en ligne, 1440 × 900 puis réduite à 1200 × 750, en WebP (moins de 200 Ko). Les captures existantes ont été faites avec Playwright ; les scripts sont dans `_work/` (ignoré par Git).

3. **Le sujet `site`** sur le dépôt du nouveau site, pour qu'il apparaisse dans le lien « vbarbanneau sur GitHub » du pied de page :

   ```
   gh repo edit vbarbanneau/<repo> --add-topic site
   ```

Aucun suivi, aucun script externe : seules les polices viennent de Google Fonts.
