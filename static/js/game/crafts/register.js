
(function () {
    class CraftRegistry {
        constructor() { this.recipes = []; }
        async load() {
            const files = await window.ThePlainsContent.loadRecipes();
            this.recipes = (files || []).map(entry => entry.data).filter(r => r && r.id && r.output && (Array.isArray(r.pattern) || (r.type === 'shapeless' && Array.isArray(r.ingredients))));
            return this.recipes;
        }
        getAll() { return this.recipes.slice(); }
        _matchesAt(recipe, grid, size, ox, oy, mirror = false) {
            const pattern = recipe.pattern || [];
            for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
                const px = x - ox, py = y - oy;
                let expected = 0;
                if (py >= 0 && py < pattern.length) {
                    const row = pattern[py] || [];
                    const ix = mirror ? row.length - 1 - px : px;
                    if (ix >= 0 && ix < row.length) expected = Number(row[ix]) || 0;
                }
                const actual = Number(grid[y * size + x]?.type) || 0;
                if (actual !== expected) return false;
            }
            return true;
        }
        findMatch(grid, size) {
            for (const recipe of this.recipes) {
                if (recipe.type === 'shapeless' && Array.isArray(recipe.ingredients)) {
                    const actual = (grid || []).map(slot => Number(slot?.type) || 0).filter(Boolean).sort((a, b) => a - b);
                    const needed = recipe.ingredients.map(item => Number(typeof item === 'object' ? item.id : item) || 0).filter(Boolean).sort((a, b) => a - b);
                    if (actual.length === needed.length && actual.every((id, index) => id === needed[index])) return recipe;
                    continue;
                }
                if (!Array.isArray(recipe.pattern) || !recipe.pattern.length) continue;
                const recipeSize = Number(recipe.grid) || recipe.pattern.length;
                if (recipeSize > size || recipe.pattern.length > size || recipe.pattern.some(row => row.length > size)) continue;
                const maxY = size - recipe.pattern.length, maxX = size - Math.max(...recipe.pattern.map(r => r.length));
                for (let y = 0; y <= maxY; y++) for (let x = 0; x <= maxX; x++) {
                    if (this._matchesAt(recipe, grid, size, x, y, false) || this._matchesAt(recipe, grid, size, x, y, true)) return recipe;
                }
            }
            return null;
        }
        canCraft(recipe, inventory) {
            const needed = new Map();
            if (recipe.type === 'shapeless' && Array.isArray(recipe.ingredients)) {
                for (const ingredient of recipe.ingredients) {
                    const id = Number(typeof ingredient === 'object' ? ingredient.id : ingredient);
                    const count = Math.max(1, Number(typeof ingredient === 'object' ? ingredient.count : 1) || 1);
                    if (id > 0) needed.set(id, (needed.get(id) || 0) + count);
                }
            } else {
                for (const row of (recipe.pattern || [])) for (const id of row) if (id) needed.set(Number(id), (needed.get(Number(id)) || 0) + 1);
            }
            return [...needed].every(([id, count]) => inventory.slots.reduce((sum, slot) => sum + (slot.type === id ? slot.count : 0), 0) >= count);
        }
    }
    window.craftRegistry = window.craftRegistry || new CraftRegistry();
})();
