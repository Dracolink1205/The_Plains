window.ThePlainsFunctions.register('biome.nyamee.decorations', function(world, x, surfaceY, z, perlin) {
    const treeNoise = perlin.noise(x * 0.08, z * 0.08);
    if (treeNoise > 0.65 && (x + z * 17) % 13 === 0 && world.getBlock(x, surfaceY + 1, z) === 0) {
        const baseY = surfaceY + 1;
        const height = 4 + Math.abs((x * 31 + z * 17) % 3);
        const topY = baseY + height - 1;
        const leaves = [];

        for (let dy = -2; dy <= 1; dy++) {
            const radius = (dy === -2 || dy === 1) ? 1 : 2;
            for (let dx = -radius; dx <= radius; dx++) {
                for (let dz = -radius; dz <= radius; dz++) {
                    if (radius === 2 && Math.abs(dx) === 2 && Math.abs(dz) === 2) continue;
                    const bx = x + dx, by = topY + dy, bz = z + dz;
                    if (dx === 0 && dz === 0 && by <= topY) continue;
                    if (world.getBlock(bx, by, bz) === 0) leaves.push([bx, by, bz]);
                }
            }
        }

        let clear = true;
        for (let i = 0; i < height; i++) {
            if (world.getBlock(x, baseY + i, z) !== 0) { clear = false; break; }
        }
        if (clear) {
            for (let i = 0; i < height; i++) world.setBlock(x, baseY + i, z, 16);
            for (const [bx, by, bz] of leaves) world.setBlock(bx, by, bz, 15);
            return;
        }
    }

    const vegNoise = perlin.noise(x * 0.3, z * 0.3);
    if (world.getBlock(x, surfaceY + 1, z) === 0) {
        if (vegNoise > 0.45) world.setBlock(x, surfaceY + 1, z, 14);
        else if (vegNoise < -0.45) world.setBlock(x, surfaceY + 1, z, 17);
    }
});
