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
