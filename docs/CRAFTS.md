# Ajouter des crafts

Les recettes sont chargées depuis `static/data/recipes/`, un fichier YAML par recette. Un craft doit avoir un `id` unique et un `output`.

## Recette façonnée (grille)

```yaml
id: the_plains:stone_bricks
type: shaped
name: Briques de pierre
grid: 3
pattern:
  - [1, 1, 0]
  - [1, 1, 0]
  - [0, 0, 0]
output:
  id: 210
  count: 4
mirror: true
category: building
group: stone
experience: 0.2
```

Les nombres de `pattern` sont les identifiants des items/blocs ; `0` représente une case vide. La recette peut être déplacée dans la grille et mise en miroir par le moteur.

## Recette sans forme

```yaml
id: the_plains:rope
type: shapeless
ingredients:
  - id: 4
    count: 2
  - id: 6
    count: 1
output:
  id: 211
  count: 3
category: tools
```

## Options documentées

- `id`, `name`, `type` (`shaped` ou `shapeless`), `grid`
- `pattern` ou `ingredients`, `output: {id, count}`
- `category`, `group`, `experience`, `cookingTime`, `station`, `unlock`
- `mirror`, `description`, `enabled`, `priority`

Les champs non interprétés par l'interface restent des métadonnées ; ils ne créent pas un nouveau poste de fabrication ou un système de progression par magie. Pour les fonctionnalités avancées, un mod peut écouter les événements du jeu et enregistrer son propre comportement.

Les recettes existantes doivent conserver leurs identifiants et leurs ingrédients pour ne pas casser les sauvegardes ou les mods qui les référencent.
