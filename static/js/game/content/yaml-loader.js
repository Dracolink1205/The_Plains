
(function (global) {
    'use strict';
    const cache = new Map();
    const pendingCategories = new Map();
    const loadedScripts = new Set();
    const pendingScripts = new Map();
    const stats = { blocks: 0, items: 0, biomes: 0, dimensions: 0, recipes: 0, errors: 0 };

    function report(category, message, error) {
        const warnings = global.LaPlaineWarnings = global.LaPlaineWarnings || [];
        warnings.push({ scope: `yaml:${category}`, message, detail: error ? String(error.message || error) : null });
        stats.errors++;
        console.warn(`[The Plains][YAML][${category}] ${message}`, error || '');
    }

    function validDefinition(entry, category) {
        if (!entry || !entry.data || typeof entry.data !== 'object' || Array.isArray(entry.data)) {
            report(category, `Définition ignorée (${entry && entry.file ? entry.file : 'fichier inconnu'}) : objet YAML attendu.`);
            return false;
        }
        return true;
    }

    async function getCategory(category) {
        if (!/^(blocks|items|biomes|dimensions|recipes)$/.test(category)) {
            throw new Error('Catégorie de contenu invalide.');
        }
        if (cache.has(category)) return cache.get(category);
        if (pendingCategories.has(category)) return pendingCategories.get(category);

        const pending = (async () => {
            const response = await fetch(`/api/content/${category}`, { cache: 'no-store' });
            if (!response.ok) {
                let detail = '';
                try {
                    const error = await response.json();
                    detail = error.error || error.detail || '';
                } catch (_) {}
                throw new Error(`Impossible de charger le contenu YAML « ${category} »${detail ? ` : ${detail}` : ''}`);
            }
            const payload = await response.json();
            if (!payload || !Array.isArray(payload.files)) {
                throw new Error(`Réponse invalide du serveur pour la catégorie « ${category} »`);
            }
            for (const entry of (Array.isArray(payload.errors) ? payload.errors : [])) {
                const file = entry && entry.file ? entry.file : 'fichier inconnu';
                const message = entry && entry.error ? entry.error : 'erreur YAML inconnue';
                report(category, `Définition ignorée (${file}) : ${message}`);
            }
            cache.set(category, payload.files);
            return payload.files;
        })();

        pendingCategories.set(category, pending);
        try {
            return await pending;
        } finally {
            pendingCategories.delete(category);
        }
    }

    async function loadFunction(file) {
        if (typeof file !== 'string' || !/^[a-zA-Z0-9_./-]+\.js$/.test(file) ||
            file.split('/').some(part => !part || part === '.' || part === '..')) {
            throw new Error(`Chemin de fonction invalide : ${file}`);
        }
        if (loadedScripts.has(file)) return;
        if (pendingScripts.has(file)) return pendingScripts.get(file);
        const pending = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = `/static/js/game/functions/${file.split('/').map(encodeURIComponent).join('/')}`;
            script.onload = resolve;
            script.onerror = () => reject(new Error(`Fonction JS introuvable : ${file}`));
            document.head.appendChild(script);
        }).then(() => {
            loadedScripts.add(file);
        }).finally(() => {
            pendingScripts.delete(file);
        });
        pendingScripts.set(file, pending);
        return pending;
    }

    async function resolveFunctions(definition) {
        const functions = definition.functions || {};
        for (const [method, reference] of Object.entries(functions)) {
            if (!reference || typeof reference !== 'object' || typeof reference.id !== 'string') continue;
            if (reference.file) await loadFunction(reference.file);
            const callback = global.ThePlainsFunctions?.get(reference.id);
            if (typeof callback !== 'function') throw new Error(`Fonction YAML non enregistrée : ${reference.id}`);
            definition[method] = callback;
        }
        delete definition.functions;
        return definition;
    }

    async function loadItems() {
        const files = await getCategory('items');
        if (!global.itemsRegistry) throw new Error('Registre des items absent.');
        let registered = 0;
        for (const entry of files) {
            if (!validDefinition(entry, 'items')) continue;
            try {
                if (global.itemsRegistry.register(entry.data)) registered++;
                else report('items', `Item refusé (${entry.file || 'fichier inconnu'}) : identifiant invalide ou doublon.`);
            } catch (error) {
                report('items', `Erreur dans ${entry.file || 'un fichier item'}.`, error);
            }
        }
        stats.items = registered;
        return registered;
    }

    async function loadBlocks() {
        const files = await getCategory('blocks');
        for (const entry of files) {
            if (!validDefinition(entry, 'blocks')) continue;
            if (!global.blockRegistry) throw new Error('Registre des blocs absent.');
            try {
                if (!global.blockRegistry.register(entry.data)) {
                    report('blocks', `Bloc refusé (${entry.file || 'fichier inconnu'}) : identifiant invalide ou doublon.`);
                }
            } catch (error) {
                report('blocks', `Erreur dans ${entry.file || 'un fichier bloc'}.`, error);
            }
        }
        stats.blocks = global.blockRegistry?.getAll?.().length || 0;
        return stats.blocks;
    }

    async function loadBiomes() {
        const files = await getCategory('biomes');
        for (const entry of files) {
            if (!validDefinition(entry, 'biomes')) continue;
            if (!global.overworldBiomeRegistry) throw new Error('Registre des biomes absent.');
            try {
                const definition = await resolveFunctions({ ...entry.data });
                if (!global.overworldBiomeRegistry.register(definition)) {
                    report('biomes', `Biome refusé (${entry.file || 'fichier inconnu'}) : identifiant invalide ou doublon.`);
                }
            } catch (error) {
                report('biomes', `Erreur dans ${entry.file || 'un fichier biome'}.`, error);
            }
        }
        stats.biomes = global.overworldBiomeRegistry?.getAll?.().length || 0;
        return stats.biomes;
    }

    async function loadDimensions() {
        const files = await getCategory('dimensions');
        for (const entry of files) {
            if (!validDefinition(entry, 'dimensions')) continue;
            const data = entry.data;
            if (!global.dimensionRegistry) throw new Error('Registre des dimensions absent.');
            try {
                let canAccess = null;
                if (data.access?.file) {
                    await loadFunction(data.access.file);
                    canAccess = global.ThePlainsFunctions?.get(data.access.id) || null;
                    if (typeof canAccess !== 'function') throw new Error(`Fonction d'accès introuvable : ${data.access.id}`);
                }
                const biomeRegistry = global[data.biomeRegistry] || global.overworldBiomeRegistry;
                if (!biomeRegistry) throw new Error(`Registre de biomes absent pour la dimension ${data.id}`);
                global.dimensionRegistry.register({ id: data.id, name: data.name, biomeRegistry, canAccess });
            } catch (error) {
                report('dimensions', `Erreur dans ${entry.file || 'un fichier dimension'}.`, error);
            }
        }
        stats.dimensions = global.dimensionRegistry?.getAll?.().length || 0;
        return stats.dimensions;
    }

    async function loadRecipes() {
        const files = await getCategory('recipes');
        stats.recipes = files.filter(entry => validDefinition(entry, 'recipes')).length;
        return files;
    }

    function getStats() {
        return Object.freeze({ ...stats, loadedCategories: [...cache.keys()] });
    }

    global.ThePlainsContent = Object.freeze({
        loadBlocks, loadItems, loadBiomes, loadDimensions, loadRecipes,
        getCategory, getStats
    });
})(window);
