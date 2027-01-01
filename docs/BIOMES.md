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
