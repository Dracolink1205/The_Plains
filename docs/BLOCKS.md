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
