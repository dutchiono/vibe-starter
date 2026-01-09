const fs = require("fs");
const path = require("path");

/**
 * Clean up "zombie" entries in OpenZeppelin manifest
 * This prevents the common ERC-1967 deployment loop error
 *
 * @param {string} manifestPath - Path to the manifest file
 * @returns {number} Number of zombie entries removed
 *
 * @example
 * const removed = healManifest('.openzeppelin/base.json');
 * console.log(`Cleaned ${removed} zombie entries`);
 */
function healManifest(manifestPath) {
    if (!fs.existsSync(manifestPath)) {
        return 0;
    }

    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
    const initialCount = manifest.proxies.length;

    // Only keep proxies that actually finished (have txHash)
    manifest.proxies = manifest.proxies.filter(p => p.txHash);

    const removed = initialCount - manifest.proxies.length;

    if (removed > 0) {
        fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
    }

    return removed;
}

/**
 * Get the manifest path for a network
 *
 * @param {string} network - Network name (e.g., 'base', 'baseSepolia')
 * @param {string} baseDir - Base directory (defaults to current working directory)
 * @returns {string} Path to the manifest file
 */
function getManifestPath(network, baseDir = process.cwd()) {
    return path.join(baseDir, ".openzeppelin", `${network}.json`);
}

module.exports = {
    healManifest,
    getManifestPath
};
