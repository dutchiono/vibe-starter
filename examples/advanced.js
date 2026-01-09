/**
 * Advanced Example: Deploy Step by Step
 *
 * This shows how to use individual functions for more control.
 *
 * Setup:
 * 1. Create a .env file with PRIVATE_KEY and PINATA_JWT
 * 2. Put your NFT image in assets/nft.png
 * 3. Run: node examples/advanced.js
 */

require("dotenv").config();
const {
    uploadToIPFS,
    uploadMetadata,
    deployNFT,
    deployFaucet
} = require("abyss-vibe-starter");

async function main() {
    console.log("🌊 Starting advanced deployment...\n");

    try {
        // Step 1: Upload image
        console.log("📤 Step 1: Uploading image...");
        const imageCID = await uploadToIPFS(
            "./assets/nft.png",
            "My NFT Image",
            process.env.PINATA_JWT
        );
        console.log(`✅ Image uploaded: ipfs://${imageCID}\n`);

        // Step 2: Create and upload metadata
        console.log("📤 Step 2: Creating metadata...");
        const metadata = {
            name: "My Advanced NFT",
            description: "An NFT deployed step by step",
            image: `ipfs://${imageCID}`,
            attributes: [
                { trait_type: "Coolness", value: "100" }
            ]
        };
        const metadataCID = await uploadMetadata(metadata, process.env.PINATA_JWT);
        const baseURI = `ipfs://${metadataCID}/`;
        console.log(`✅ Metadata uploaded: ${baseURI}\n`);

        // Step 3: Deploy NFT
        console.log("🚀 Step 3: Deploying NFT...");
        const nft = await deployNFT({
            name: "My Advanced NFT",
            symbol: "ADV",
            baseURI
        });
        console.log(`✅ NFT deployed: ${nft.address}\n`);

        // Step 4: Deploy Faucet (ETH-only)
        console.log("🚀 Step 4: Deploying Faucet...");
        const faucet = await deployFaucet({
            // Use BURN address for ETH-only faucets
            // If you have your own token, use its address instead
            tokenAddress: "0x000000000000000000000000000000000000dEaD", // BURN address = ETH only
            tokenAmount: "0", // No tokens
            ethAmount: "10000000000000000" // 0.01 ETH per claim
        });
        console.log(`✅ Faucet deployed: ${faucet.address}\n`);

        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        console.log("🎉 All done!");
        console.log(`NFT: ${nft.address}`);
        console.log(`Faucet: ${faucet.address}`);
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

    } catch (error) {
        console.error("\n❌ Error:", error.message);
        if (error.stack) {
            console.error(error.stack);
        }
        process.exit(1);
    }
}

main();
