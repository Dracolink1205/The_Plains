(function () {
    const status = document.getElementById('loading-text');
    const setStatus = value => { if (status) status.textContent = value; };
    const scriptCache = new Map();
    function loadScript(url) {
        if (scriptCache.has(url)) return scriptCache.get(url);
        const promise = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = url + (url.includes('?') ? '&' : '?') + 'v=20261230-bootstrap-yaml';
            script.onload = () => resolve();
            script.onerror = () => reject(new Error(`Impossible de charger le script : ${url}`));
            document.head.appendChild(script);
        });
        scriptCache.set(url, promise);
        return promise;
    }
    async function loadAll() {
        const modulesResponse = await fetch('/api/modules');
        if (!modulesResponse.ok) throw new Error('Impossible de récupérer la liste des modules.');
        const modules = await modulesResponse.json();
        const safeFiles = (files) => Array.isArray(files) ? files.filter(name => typeof name === 'string' && /^[a-zA-Z0-9_.-]+\.js$/.test(name)) : [];

        setStatus('Chargement des systèmes et des comportements...');
        for (const file of safeFiles(modules.blockBehaviors)) await loadScript(`/static/js/world/blocks/${encodeURIComponent(file)}`);
        for (const file of safeFiles(modules.itemBehaviors)) await loadScript(`/static/js/world/items/${encodeURIComponent(file)}`);

        setStatus('Chargement des blocs YAML de The Plains 0.1.0.0...');
        await window.ThePlainsContent.loadBlocks();
        await window.ThePlainsContent.loadItems();
        window.itemsRegistry?.registerBlocks();
        await window.blockRegistry?.loadCustomFiles?.(loadScript);
        await window.itemsRegistry?.loadCustomFiles?.(loadScript);

        setStatus('Chargement des recettes et systèmes d’entités...');
        await loadScript('/static/js/game/crafts/register.js');
        await window.craftRegistry.load();
        await loadScript('/static/js/game/mobs/register.js');

        setStatus('Chargement des biomes et dimensions YAML...');
        await loadScript('/static/js/game/dimensions/overworld/biomes/register.js');
        await window.ThePlainsContent.loadBiomes();
        await window.ThePlainsContent.loadDimensions();

        setStatus('Initialisation du monde...');
        await loadScript('/static/js/world/generation.js');
        await loadScript('/static/js/managers/sound-manager/sound.js');
        await loadScript('/static/js/particles/particles.js');
        await loadScript('/static/js/world/world.js');
        await loadScript('/static/js/world/world-data.js');
        await loadScript('/static/js/player/player.js');
        await loadScript('/static/js/player/inventory-ui.js');
        await loadScript('/static/js/particles/base-effects.js');

        setStatus('Chargement des fonctionnalités extensibles...');
        await loadScript('/static/js/game/features/register.js');
        for (const file of safeFiles(modules.features)) {
            await loadScript(`/static/js/game/features/${encodeURIComponent(file)}`);
        }

        if (window.LaPlaineModLoader) {
            setStatus('Chargement des mods activés...');
            const result = await window.LaPlaineModLoader.loadEnabledMods();
            for (const failure of result.errors || []) console.warn(`[The Plains] Mod ignoré (${failure.id}) : ${failure.error}`);
        }
        setStatus('Démarrage du jeu...');
        await loadScript('/static/js/main.js');
        window.LaPlaineDiagnostics?.display?.();
    }
    loadAll().catch(error => {
        console.error('[The Plains 0.1.0.0] Erreur de démarrage :', error);
        setStatus(`Erreur de démarrage : ${error.message} (voir la console)`);
        window.LaPlaineDiagnostics?.display?.();
    });
})();