const fs = require("fs");
const path = require("path");

// Load ENV
require("dotenv").config();

// Use the SDK internally
const { deployEverything } = require("../src/sdk");

/**
 * ABYSS VIBE STARTER KIT: MASTER LAUNCHER
 *
 * One script to rule them all.
 * Resilient, self-healing, and dummy-proof.
 *
 * Now powered by the SDK!
 */

async function main() {
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("🌊 ABYSS VIBE STARTER: LAUNCHING...");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

    // Pre-flight Checks
    if (!process.env.PRIVATE_KEY || !process.env.PINATA_JWT) {
        console.error("❌ Error: Missing configuration in .env");
        console.error("   Required: PRIVATE_KEY, PINATA_JWT");
        process.exit(1);
    }

    // Check for NFT image
    const imagePath = path.join(__dirname, "../assets/nft.png");
    if (!fs.existsSync(imagePath)) {
        console.error("❌ Error: Drop your image in 'assets/nft.png' first!");
        process.exit(1);
    }

    try {
        // Use the SDK to deploy everything
        const result = await deployEverything({
            nft: {
                name: process.env.NFT_NAME || "Abyss Vibe NFT",
                symbol: process.env.NFT_SYMBOL || "VIBE",
                imagePath: imagePath,
                description: process.env.NFT_DESCRIPTION || "A Vibe-powered NFT deployed with the Abyss Starter Kit."
            },
            faucet: {
                // Default to ETH-only (BURN address)
                // Users can set FAUCET_TOKEN_ADDRESS if they have their own token
                tokenAddress: process.env.FAUCET_TOKEN_ADDRESS || "0x000000000000000000000000000000000000dEaD", // BURN = ETH only
                tokenAmount: process.env.FAUCET_TOKEN_CLAIM || "0",
                ethAmount: process.env.FAUCET_ETH_CLAIM || "10000000000000000" // 0.01 ETH default
            },
            pinataJWT: process.env.PINATA_JWT,
            network: process.env.NETWORK || "base"
        });

        console.log("\n📝 Deployment Summary:");
        console.log(`   NFT: ${result.nft.address}`);
        console.log(`   Faucet: ${result.faucet.address}`);
        console.log(`   Metadata: ${result.metadata.baseURI}`);
        console.log("\n💡 Remember to fund your faucet with ETH and tokens!");
        console.log("   Check deployments/all-contracts.json for details.\n");

    } catch (error) {
        console.error("\n❌ Launch failed:", error.message);
        if (error.stack) {
            console.error(error.stack);
        }
        process.exit(1);
    }
}

main();
