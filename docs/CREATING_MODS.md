# Créer un mod

Un mod est un dossier contenant au minimum un manifeste et un fichier d'entrée. Exemple :

```text
extras/mods/
└── my_first_mod/
    ├── manifest.json
    └── main.js
```

`manifest.json` décrit `id`, `name`, `version`, `description`, `compatibility`, `entry`, `dependencies` et éventuellement les paramètres de menu reconnus par le chargeur.

```js
(function () {
  'use strict';
  const api = window.LaPlaineAPI;
  if (!api) throw new Error('LaPlaineAPI indisponible');
  api.on('game:ready', ({ world, player }) => {
    console.info('Mon mod est prêt', Boolean(world), Boolean(player));
  });
})();
```
