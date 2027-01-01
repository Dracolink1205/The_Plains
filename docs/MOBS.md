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
