/**
 * 🌊 Abyss Vibe Starter SDK
 *
 * Simple, beginner-friendly SDK for deploying NFTs and Faucets on Base
 *
 * @example
 * // Simple usage - deploy everything
 * const { deployEverything } = require('@abyss/vibe-starter');
 *
 * const result = await deployEverything({
 *   nft: {
 *     name: "My NFT",
 *     symbol: "NFT",
 *     imagePath: "./assets/nft.png"
 *   },
 *   faucet: {
 *     tokenAddress: "0x000000000000000000000000000000000000dEaD", // BURN = ETH only
 *     tokenAmount: "0", // No tokens
 *     ethAmount: "10000000000000000" // 0.01 ETH
 *   },
 *   pinataJWT: process.env.PINATA_JWT
 * });
 *
 * console.log("NFT:", result.nft.address);
 * console.log("Faucet:", result.faucet.address);
 */

const { uploadToIPFS, uploadMetadata } = require('./ipfs');
const { deployNFT, deployFaucet } = require('./deploy');
const { healManifest, getManifestPath } = require('./manifest');

/**
 * Deploy everything: NFT + Faucet
 * This is the easiest way to get started!
 *
 * @param {Object} options - Deployment options
 * @param {Object} options.nft - NFT configuration
 * @param {string} options.nft.name - NFT name
 * @param {string} options.nft.symbol - NFT symbol
 * @param {string} options.nft.imagePath - Path to NFT image file
 * @param {string} [options.nft.description] - NFT description (optional)
 * @param {Object} options.faucet - Faucet configuration
 * @param {string} [options.faucet.tokenAddress] - Token address (use BURN address "0x000000000000000000000000000000000000dEaD" for ETH-only)
 * @param {string} options.faucet.tokenAmount - Token amount per claim (in wei)
 * @param {string} options.faucet.ethAmount - ETH amount per claim (in wei)
 * @param {string} options.pinataJWT - Your Pinata JWT token
 * @param {string} [options.network] - Network name (default: 'base')
 * @returns {Promise<Object>} Deployment results
 *
 * @example
 * const result = await deployEverything({
 *   nft: {
 *     name: "My Cool NFT",
 *     symbol: "COOL",
 *     imagePath: "./assets/nft.png"
 *   },
 *   faucet: {
 *     tokenAmount: "1000000000000000000",
 *     ethAmount: "10000000000000000"
 *   },
 *   pinataJWT: process.env.PINATA_JWT
 * });
 */
async function deployEverything(options) {
    const { nft, faucet, pinataJWT, network = 'base' } = options;

    if (!pinataJWT) {
        throw new Error("pinataJWT is required. Get one from https://pinata.cloud");
    }

    // Heal manifest before starting
    const manifestPath = getManifestPath(network);
    const removed = healManifest(manifestPath);
    if (removed > 0) {
        console.log(`🧹 Cleaned ${removed} zombie entries from manifest`);
    }

    // Step 1: Upload NFT image
    console.log("\n🖼️  Step 1: Uploading NFT image...");
    const imageCID = await uploadToIPFS(nft.imagePath, "Vibe NFT Asset", pinataJWT);
    console.log(`✅ Image uploaded: ipfs://${imageCID}`);

    // Step 2: Create and upload metadata
    console.log("\n📋 Step 2: Creating metadata...");
    const metadata = {
        name: nft.name,
        description: nft.description || "A Vibe-powered NFT deployed with the Abyss Starter Kit.",
        image: `ipfs://${imageCID}`,
        external_url: "https://fathomtheabyss.xyz"
    };
    const metadataCID = await uploadMetadata(metadata, pinataJWT);
    const baseURI = `ipfs://${metadataCID}/`;
    console.log(`✅ Metadata uploaded: ${baseURI}`);

    // Step 3: Deploy NFT
    console.log("\n🚀 Step 3: Deploying NFT...");
    const nftResult = await deployNFT({
        name: nft.name,
        symbol: nft.symbol,
        baseURI
    });

    // Step 4: Deploy Faucet
    console.log("\n🚀 Step 4: Deploying Faucet...");
    const faucetResult = await deployFaucet({
        tokenAddress: faucet.tokenAddress,
        tokenAmount: faucet.tokenAmount,
        ethAmount: faucet.ethAmount
    });

    console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("🎉 ALL DEPLOYED SUCCESSFULLY!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`NFT: ${nftResult.address}`);
    console.log(`Faucet: ${faucetResult.address}`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

    return {
        nft: nftResult,
        faucet: faucetResult,
        metadata: {
            imageCID,
            metadataCID,
            baseURI
        }
    };
}

// Export everything for advanced users
module.exports = {
    // Easy mode - just deploy everything
    deployEverything,

    // Individual functions for advanced users
    deployNFT,
    deployFaucet,
    uploadToIPFS,
    uploadMetadata,
    healManifest,
    getManifestPath
};
