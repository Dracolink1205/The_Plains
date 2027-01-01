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
