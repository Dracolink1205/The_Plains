# Contenu YAML — The Plains

Les définitions de contenu sont chargées depuis `static/data/<categorie>/`.
Catégories actuellement exposées par Flask : `blocks`, `items`, `biomes`,
`dimensions` et `recipes`.

## Règles générales

- Un fichier YAML doit contenir un objet clé/valeur (pas une liste à la racine).
- Un fichier vide, illisible ou invalide est signalé sans empêcher les autres
  fichiers de la catégorie d'être chargés.
- Les identifiants numériques des blocs et items restent nécessaires pour
  préserver le stockage et les sauvegardes actuels.
- Les champs inconnus sont conservés dans les définitions lorsque le registre
  correspondant accepte l'objet, mais ils ne produisent pas automatiquement
  un comportement. Il faut qu'un système du jeu les interprète.

## Blocs

Le registre conserve les champs YAML et normalise notamment `hardness`, `blastResistance`, `collision`, `friction`, `slipperiness`, `gravity`, `replaceable`, `waterloggable`, `tool`, `level`, `requiredTool`, `requiredToolLevel`, `drop`, `dropRate`, `dropNumber`, `xpDrop`, `lightLevel`, `lightColor`, `lightRadius`, `lightFlicker`, `renderLayer`, `random-tick`, `tick-interval`, `states`, `rotation`, `piston-behavior`, `flammability`, `fireSpread`, `loot-table`, `placed-sound`, `broken-sound`, `tags`, `behaviors` et `custom-file`. Les propriétés qui ne sont pas lues par un système restent des métadonnées.

## Items

Exemple de définition compatible avec le registre actuel :

```yaml
id: 210
name: Cristal brut
type: material
stack: 64
textures:
  all: crystal_raw.png
behaviors:
  - glowing
```

Champs actuellement normalisés par le registre : `id`, `name`, `texture`,
`textures`, `place`, `tool`, `type`, `level`, `stack` / `stack-number`,
`maxDurability`, `custom-file`, `dynamic-light` et `behaviors`.

Les items acceptent également `description`, `category`, `rarity`, `max-stack-size`, `attack-damage`, `attack-speed`, `mining-speed`, `fuel-ticks`, `food`, `armor`, `enchantments`, `use-duration`, `cooldown`, `equip-slot`, `useOn`, `consumable` et `fire-resistant`.

## Recettes

Une recette doit avoir un `id` et un `output: {id, count}`. Les recettes façonnées utilisent `type: shaped`, `grid` et `pattern` (tableau d'IDs, `0` pour une case vide). Les recettes sans forme utilisent `type: shapeless` et `ingredients` (IDs ou objets `{id, count}`). Les options `category`, `group`, `experience`, `cookingTime`, `station`, `unlock`, `mirror`, `description`, `enabled` et `priority` peuvent être stockées comme métadonnées ; elles ne sont actives que si l'interface ou un mod les interprète.

## Biomes et terrain

Les biomes acceptent `terrain.amplitude`, `terrain.rolling`, `terrain.detail`, `terrain.ridges`, `terrain.wave` et `terrain.warp` pour régler le relief. Ces paramètres sont utilisés par le générateur actuel.

## Fonctions JavaScript référencées

Les biomes peuvent référencer des fonctions déclarées dans un fichier sous
`static/js/game/functions/` :

```yaml
id: plaine
name: Plaine
functions:
  generateDecorations:
    id: biomes.plaine.decorations
    file: biomes/plaine.js
```

Le fichier JS doit enregistrer la fonction dans `ThePlainsFunctions`, par
exemple :

```js
window.ThePlainsFunctions.register(
  'biomes.plaine.decorations',
  function (context) {
    // Comportement personnalisé
  }
);
```

Les références de fichiers sont limitées au dossier de fonctions et les
chemins contenant `.` ou `..` comme segments sont refusés.

## État de l'architecture

Cette documentation décrit les capacités réellement présentes dans cette
version. Les catégories `entities`, `tools`, `armor` et `effects` ne sont pas
encore des catégories YAML prises en charge par l'API Flask. Elles pourront
être ajoutées lorsque leurs registres et leur cycle de chargement seront prêts.
