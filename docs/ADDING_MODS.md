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
