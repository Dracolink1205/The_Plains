# Items YAML — The Plains 0.1

Les items indépendants peuvent être déclarés dans ce dossier avec un fichier `.yml`
ou `.yaml`. Les identifiants restent **numériques** dans cette version afin de
préserver la compatibilité avec le registre et les sauvegardes existants.

Exemple :

```yaml
id: 100
name: Cristal
type: material
texture: crystal.png
stack: 64
maxDurability: 0
dynamicLight: false
behaviors: []
```

Propriétés actuellement interprétées par `itemsRegistry` :

| Propriété | Description |
|---|---|
| `id` | Identifiant numérique positif et unique |
| `name` | Nom affiché |
| `type` | Type d'item (outil, armure, matériau...) |
| `texture` | Texture principale |
| `textures` | Dictionnaire de textures |
| `place` | ID du bloc placé, ou `null` |
| `stack` / `stackNumber` / `stack-number` | Taille maximale de pile |
| `tool` | Indique si l'item est un outil |
| `level` | Niveau de l'outil |
| `maxDurability` | Durabilité maximale |
| `dynamicLight` / `dynamic-light` | Active le comportement de lumière dynamique |
| `behaviors` | Nom ou liste de comportements enregistrés |
| `customFile` / `custom-file` | Fichier JS personnalisé à charger |

Les propriétés supplémentaires sont conservées dans l'objet enregistré, mais ne
produisent pas automatiquement un effet en jeu : un système ou un comportement
doit explicitement les exploiter.

## Ordre de chargement

1. Les blocs YAML sont chargés.
2. Les items YAML sont enregistrés.
3. Les items d'inventaire correspondant aux blocs sont générés pour les IDs qui
   n'ont pas déjà été déclarés.
4. Les fichiers `customFile` des blocs et des items sont chargés.

Un item YAML dont l'ID est déjà enregistré est ignoré : le premier enregistrement
reste prioritaire. Choisis donc un ID libre et vérifie les IDs existants avant
d'ajouter un item.

Les recettes ne sont pas encore automatiquement liées à ces définitions dans
cette première étape de restructuration.
