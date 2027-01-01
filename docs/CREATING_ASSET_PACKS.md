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
