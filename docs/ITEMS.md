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
