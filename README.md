# THE PLAINS :
The Plains est un jeu fait en Javascript, CSS, HTML, python, mais aussi en YAML et en JSON.
C'est un Minecraft like basé sur la lib tone.js et Three.js, ainsi que ses extensions.
Dans ce readme, je vais principalement appeler The Plains "Le projet".
Je fait ce projet grâce à de l'IA, ce n'est pas par flemme, mais parce que je ne sais pas coder, et je n'ais pas du tout le temps d'apprendre, mais je fait tout les assets du jeu ( textures, sons, et icones ) moi même.
D'ailleurs, en parlant des assets, même si c'est mis dans le Licence, ils ne sont pas utilisables par d'autres personnes, en gros, ils sont protégés par des droits d'auteurs, donc c'est pas légal de les utiliser sur un projet que vous allez rendre publique.

# La documentation :
Il existe de la documentation dans le projet oui ( dans le dossier docs/)
Et les voici tous !

# Ajouter un mod

1. Créez un dossier de mod dans le répertoire `extras/mods/` de l'installation.
2. Ajoutez un `manifest.json`.
3. Placez le point d'entrée déclaré dans `entry` (par défaut `main.js`).
4. Redémarrez/actualisez le jeu et activez le mod dans le gestionnaire si nécessaire.

```json
{
  "id": "my_first_mod",
  "name": "Mon premier mod",
  "version": "1.0.0",
  "description": "Exemple de mod",
  "compatibility": "*",
  "entry": "main.js",
  "dependencies": []
}
```

L'ID doit être stable et unique. Les dépendances doivent référencer des IDs existants et activés. Évitez les chemins absolus, `..` et les scripts provenant de sources inconnues. Le chargeur vérifie les dépendances, les cycles et la compatibilité déclarée, mais un mod JavaScript s'exécute avec les privilèges du navigateur : installez uniquement des mods de confiance.

# Asset Packs — The Plains

Les nouveaux packs utilisent `pack.yml` (ou `pack.yaml`). `manifest.json` reste accepté pour la compatibilité avec les anciens packs. Dans une archive ZIP, placez le manifeste à la racine.

## Types

- `all` : textures et sons du jeu.
- `texture` : textures uniquement.
- `sounds` : sons uniquement.
- `skin` : skins additionnels (ne remplace jamais le skin natif).
- `shader`, `ui`, `language`, `data` : types réservés aux extensions futures.

Un pack de type `skin` peut ajouter des images dans `assets/skins/`. Formats acceptés : PNG, JPG, JPEG et WebP. Les skins doivent respecter l'atlas UV attendu par le modèle joueur actuel (format Minecraft classique 64×64 recommandé). Les skins natifs restent disponibles.

## Exemple : pack de skins

```yaml
id: forest_skins
name: Forest Skins
version: 1.0.0
author: Example Author
description: Quelques skins additionnels.
pack-type: skin
```

Arborescence :

```text
ForestSkins.zip
├── pack.yml
└── assets/
    └── skins/
        ├── ranger.png
        └── druid.png
```

## Exemple : textures et sons

```yaml
id: soft_world
name: Soft World
version: 1.0.0
pack-type: all
texture_overrides:
  blocks/stone.png: textures/stone_soft.png
sound_overrides:
  background/musics/ambiance.ogg: music/soft_ambience.ogg
```

Les chemins des overrides sont relatifs à `assets/textures/` et `assets/sounds/` dans le pack. Les fichiers absents doivent retomber sur les ressources originales du jeu.

## Sécurité et compatibilité

- Le YAML est lu avec `yaml.safe_load` ; les tags Python arbitraires ne sont pas exécutés.
- Les chemins contenant `..`, les séparateurs Windows et les chemins absolus sont rejetés par les routes de ressources.
- Les fichiers de skin sont limités à 8 Mio par réponse ; les ressources générales de pack conservent leur limite serveur existante.
- `manifest.json` reste pris en charge afin de ne pas casser les packs historiques.

# Ajouter un asset pack

Les packs sont découverts dans les répertoires `extras/asset_packs/` et les emplacements de compatibilité listés par l'application. Un dossier de pack doit contenir `pack.yml`, `pack.yaml` ou `manifest.json`.

```yaml
id: my_textures
name: Mes textures
description: Remplace les textures de base.
version: 1.0.0
pack-type: texture
```

Installez le dossier complet, vérifiez que les chemins de ressources sont valides, puis activez le pack depuis le menu correspondant. Ne distribuez pas les assets du jeu de base sans autorisation : le fichier `LICENSE` distingue le code source des ressources graphiques, audio et 3D.

# Ajouter des biomes

Ajoutez un fichier `.yml` dans `static/data/biomes/`. Les biomes sont enregistrés via `overworldBiomeRegistry`.

```yaml
dimension: overworld
id: crystal_valley
name: Vallée cristalline
surfaceBlock: 210
subSurfaceBlock: 2
stoneBlock: 1
baseHeight: 20
elevationScale: 13
detailScale: 3
terrain:
  amplitude: 5
  rolling: 3
  detail: 0.8
  ridges: 1.2
  wave: 0.7
  warp: 28
criteria:
  altitude: {min: 12, max: 45}
  vegetation: {min: 0.1, max: 1}
  temperature: {min: -0.5, max: 0.5}
  humidity: {min: -0.4, max: 0.6}
functions:
  generateDecorations:
    id: biomes.crystal_valley.decorations
    file: biomes/crystal-valley.js
```

`surfaceBlock`, `subSurfaceBlock` et `stoneBlock` sont des IDs de blocs. `baseHeight`, `elevationScale` et `detailScale` pilotent le relief. Le sous-objet `terrain` permet de régler amplitude, collines, détails, crêtes, ondulation et déformation des coordonnées. Les valeurs sont déterministes avec la seed du monde.

Les fonctions personnalisées doivent être enregistrées dans `ThePlainsFunctions` et le chemin doit rester dans `static/js/game/functions/`. Les critères de sélection doivent être suffisamment distincts pour éviter qu'un biome ne prenne toute la carte.

# Ajouter des blocs

Ajoutez un fichier YAML dans `static/data/blocks/`. L'ID doit être unique (la plage 0–254 est celle utilisée par les tables compactes de rendu actuelles ; 0 reste l'air).

```yaml
id: 210
name: Pierre lumineuse
textures:
  all: /static/assets/textures/blocks/glowstone.png
itemTexture: /static/assets/textures/items/glowstone.png
hardness: 0.8
blastResistance: 1.5
tool: pickaxe
level: 1
drop: 210
dropRate: 100
dropNumber: 1
lightLevel: 12
lightColor: 0xffcc66
lightRadius: 8
transparent: false
collision: true
friction: 0.8
sound: stone
tags: [stone, luminous]
```

## Options disponibles

Textures : `textures.all`, `top`, `bottom`, `sides`, `itemTexture`, `renderLayer`.
Physique : `hardness`, `blastResistance`, `collision`, `friction`, `slipperiness`, `gravity`, `replaceable`, `waterloggable`.
Minage/loot : `tool`, `level`, `requiredTool`, `requiredToolLevel`, `break-time`, `mining-speed`, `drop`, `dropRate`, `dropNumber`, `dropRates`, `xpDrop`, `loot-table`.
Lumière : `lightLevel`, `lightColor`, `lightRadius`, `lightFlicker`, `lightFlickerSpeed`, `lightIntensity`, `luminous`.
Comportement : `isPlant`, `isFluid`, `viscosity`, `damage-per-sec`, `grow-speed`, `random-tick`, `tick-interval`, `behaviors`, `custom-file`, `states`, `rotation`, `piston-behavior`, `fireSpread`, `flammability`.
Audio/UI : `sound`, `placed-sound`, `broken-sound`, `ambient-sound`, `UI`, `map-color`, `tags`.

Les propriétés sont normalisées par le registre. Certaines sont des métadonnées prévues pour des comportements de mods : une option n'a d'effet en jeu que si le moteur concerné l'implémente. Les IDs supérieurs à 254 ne sont pas rendus correctement par les tables actuelles.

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

# Créer un asset pack et ses différents types

Un pack contient un manifeste (`pack.yml`, `pack.yaml` ou `manifest.json`) et les ressources attendues par son type.

```yaml
id: my_pack
name: Mon pack
version: 1.0.0
description: Ressources personnalisées.
pack-type: texture
```

## Types de packs

- `texture` : textures de blocs, items et autres éléments visuels.
- `shader` : effets de rendu, avec les fichiers et le format pris en charge par le gestionnaire de shaders.
- `resource` / `assets` : ressources complémentaires si le chargeur de la version installée les prend en charge.
- `sound` : sons personnalisés ; vérifiez le format et les chemins référencés.
- `model` : modèles 3D, uniquement si le mod ou le moteur qui les utilise fournit un chargeur compatible.

Tous les types ne disposent pas nécessairement d'un chargeur autonome. Un manifeste accepté ne garantit pas que chaque ressource sera interprétée. Pour un pack de textures, conservez les noms/chemins attendus par les blocs et items, fournissez des images aux dimensions cohérentes et testez les textures manquantes.
# Créer un asset pack et ses différents types

Un pack contient un manifeste (`pack.yml`, `pack.yaml` ou `manifest.json`) et les ressources attendues par son type.

```yaml
id: my_pack
name: Mon pack
version: 1.0.0
description: Ressources personnalisées.
pack-type: texture
```

## Types de packs

- `texture` : textures de blocs, items et autres éléments visuels.
- `shader` : effets de rendu, avec les fichiers et le format pris en charge par le gestionnaire de shaders.
- `resource` / `assets` : ressources complémentaires si le chargeur de la version installée les prend en charge.
- `sound` : sons personnalisés ; vérifiez le format et les chemins référencés.
- `model` : modèles 3D, uniquement si le mod ou le moteur qui les utilise fournit un chargeur compatible.

Tous les types ne disposent pas nécessairement d'un chargeur autonome. Un manifeste accepté ne garantit pas que chaque ressource sera interprétée. Pour un pack de textures, conservez les noms/chemins attendus par les blocs et items, fournissez des images aux dimensions cohérentes et testez les textures manquantes.

# Créer un mod

Un mod est un dossier contenant au minimum un manifeste et un fichier d'entrée. Exemple :

```text
extras/mods/
└── my_first_mod/
    ├── manifest.json
    └── main.js
```

`manifest.json` décrit `id`, `name`, `version`, `description`, `compatibility`, `entry`, `dependencies` et éventuellement les paramètres de menu reconnus par le chargeur.

```js
(function () {
  'use strict';
  const api = window.LaPlaineAPI;
  if (!api) throw new Error('LaPlaineAPI indisponible');
  api.on('game:ready', ({ world, player }) => {
    console.info('Mon mod est prêt', Boolean(world), Boolean(player));
  });
})();
```

# Ajouter des dimensions

Ajoutez un YAML dans `static/data/dimensions/`. La dimension référence un registre de biomes existant.

```yaml
id: crystal_realm
name: Royaume cristallin
biomeRegistry: overworldBiomeRegistry
access:
  id: dimensions.crystal_realm.access
  file: dimensions/crystal-realm.js
```

La fonction d'accès est facultative. Si elle est présente, le fichier JS doit enregistrer l'identifiant indiqué dans `ThePlainsFunctions` et retourner un booléen (ou une valeur assimilable) selon le contexte d'accès. Le registre de dimensions utilise actuellement un registre de biomes déjà disponible : créer un registre entièrement indépendant nécessite un mod/du code moteur supplémentaire.

Pensez aussi à définir les portails, les coordonnées d'arrivée, les règles de génération, la lumière, le ciel, les sons et les transitions. Les paramètres qui ne sont pas consommés par le moteur restent des métadonnées.

# Ajouter des items

Créez un fichier `.yml` dans `static/data/items/`. L'identifiant doit être un entier positif libre et ne doit pas entrer en collision avec un item déjà enregistré.

```yaml
id: 210
name: Cristal brut
type: material
description: Un cristal qui émet une faible lueur.
category: resources
rarity: uncommon
stack: 64
max-stack-size: 64
textures:
  all: /static/assets/textures/items/crystal.png
tags: [crafting, mineral]
dynamic-light: true
lightLevel: 5
lightColor: 0x66ccff
lightRadius: 5
behaviors: []
```

## Options principales

- Identité : `id`, `name`, `description`, `type`, `category`, `rarity`, `tags`
- Apparence : `texture`, `textures.all`, `textures.front`, `atlas`, `animation`
- Empilement : `stack`, `stack-number`, `max-stack-size`
- Placement : `place` (ID du bloc placé), `useOn`, `equip-slot`
- Outil : `tool`, `level`, `mining-speed`, `attack-damage`, `attack-speed`
- Durabilité : `maxDurability`, `durability`
- Consommation : `consumable`, `food`, `use-duration`, `cooldown`
- Divers : `fuel-ticks`, `armor`, `enchantments`, `fire-resistant`, `custom-file`, `behaviors`, `dynamic-light`

`behaviors` référence des comportements déjà enregistrés dans `window.itemBehaviorRegistry`. `custom-file` charge un script sous `/static/js/` : n'y placez que du code de confiance. Les propriétés YAML inconnues sont conservées par le registre, mais n'ont aucun effet tant qu'un système ne les lit pas.

# Ajouter des mobs

Dans cette version, le dossier `static/data/mobs/` est documenté, mais les mobs ne disposent pas encore d'un chargeur YAML de première classe dans l'API de contenu. Ne créez donc pas un fichier YAML en supposant qu'il sera automatiquement spawné.

Pour ajouter un mob fonctionnel, utilisez un mod JavaScript dans `extras/mods/<id>/` (ou le dossier mods reconnu par l'installation), avec un `manifest.json` et un `main.js`. Le mod doit utiliser les API réellement exposées par `window.LaPlaineAPI`, vérifier les objets disponibles et s'abonner aux événements de cycle de vie plutôt que de remplacer le moteur.

Manifest minimal :

```json
{
  "id": "example_mobs",
  "name": "Example Mobs",
  "version": "1.0.0",
  "compatibility": "*",
  "entry": "main.js",
  "dependencies": []
}
```

Pour un mob complet, prévoyez au minimum : identifiant namespacé, nom, modèle/texture, dimensions de collision, santé, vitesse, dégâts, comportement, butin, règles de spawn par biome/hauteur/lumière et options de sauvegarde. Ces éléments nécessitent un registre et un système d'entités compatibles ; un mod peut fournir cette couche, mais le format exact dépend de son implémentation.

# Modifier le jeu et le republier légalement

Ce guide résume les conditions indiquées par le `LICENSE` fourni avec The Plains ; il ne constitue pas un avis juridique.

## Code source

Le code source est distribué selon les conditions précisées dans le fichier `LICENSE` de cette version. Vous pouvez l'étudier, le modifier et redistribuer le code sous réserve de conserver les mentions de copyright, le texte de licence et les avis requis. Lors d'une redistribution, fournissez un fichier `LICENSE` complet dans votre version.

## Assets

Les textures, images, modèles, sons, musiques et autres ressources graphiques ne sont pas couverts par la permission MIT du code. Ils restent protégés par le droit d'auteur de Dracolink1205, sauf indication distincte. Ne les copiez pas et ne les redistribuez pas sans autorisation. Utilisez vos propres ressources ou des ressources dont la licence autorise explicitement la redistribution.


## Avant publication

- Fournissez les licences des dépendances et des ressources tierces.
- Distinguez clairement vos modifications et votre version de The Plains.
- N'utilisez pas les marques, logos ou visuels d'origine d'une manière qui suggère une approbation officielle.
- Ne publiez pas de secrets, clés, données privées ou contenus dont vous ne détenez pas les droits.
- Vérifiez les règles applicables dans votre pays et les licences de chaque composant.

Pour une exploitation commerciale ou un cas litigieux, demandez conseil à un juriste. La licence du code ne vous transfère pas automatiquement les droits sur les assets.
