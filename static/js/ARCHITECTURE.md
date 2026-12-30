# Architecture JavaScript — The Plains 0.1

## Démarrage

`templates/index.html` charge les bibliothèques et les fondations synchrones,
puis délègue le chargement asynchrone à `bootstrap/game-bootstrap.js`.

Le bootstrap conserve l'ordre de chargement historique : comportements de blocs
et d'items, contenu YAML, registres, monde, joueur, fonctionnalités, mods, puis
`main.js`. Cette séparation retire l'orchestration du HTML sans changer le
modèle d'exécution global des scripts.

## Contenu YAML

Le backend expose désormais aussi `items` via `/api/content/items`.
Les items YAML sont chargés avant `itemsRegistry.registerBlocks()` : un item
indépendant peut donc réserver son ID et éviter qu'une représentation d'item
de bloc soit générée à sa place.

Les IDs d'items restent numériques pour cette version. Les IDs namespacés
nécessiteraient une évolution coordonnée du registre, des inventaires et des
sauvegardes ; ils ne sont pas introduits ici.

## Limites de cette étape

Cette mise à jour est volontairement incrémentale. Elle ne convertit pas les
scripts en ES modules et ne découpe pas encore `main.js` ou `world.js`, car
ces changements demandent des tests fonctionnels du jeu pour préserver les
dépendances implicites existantes.


## Diagnostics et robustesse YAML — passe suivante

Le chargeur YAML partage désormais les requêtes simultanées d'une même
catégorie afin d'éviter les fetchs en double. Les erreurs par fichier sont
comptabilisées et les items passent par la même validation de définition que
les autres catégories.

`LaPlaineContent.getStats()` expose un instantané des contenus chargés.
La console du navigateur accepte maintenant `LaPlaineDiagnostics.execute('/content')`
pour afficher les compteurs YAML et les erreurs rencontrées.

Les recettes restent seulement lues et comptabilisées : elles ne sont pas
encore enregistrées dans un registre de recettes par cette passe. Leur
intégration complète nécessite de vérifier le format attendu par le système
de craft existant.
