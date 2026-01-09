/**
 * Simple Example: Deploy Everything
 *
 * This is the easiest way to use the SDK!
 *
 * Setup:
 * 1. Create a .env file with PRIVATE_KEY and PINATA_JWT
 * 2. Put your NFT image in assets/nft.png
 * 3. Run: node examples/simple.js
 */

require("dotenv").config();
const { deployEverything } = require("abyss-vibe-starter");

async function main() {
    console.log("🌊 Starting deployment...\n");

    try {
        const result = await deployEverything({
            nft: {
                name: "My First NFT",
                symbol: "FIRST",
                imagePath: "./assets/nft.png",
                description: "My first NFT deployed with Abyss Vibe Starter!"
            },
            faucet: {
                // ETH-only faucet (no custom tokens)
                // Use BURN address to indicate ETH-only mode
                tokenAddress: "0x000000000000000000000000000000000000dEaD", // BURN address = ETH only
                tokenAmount: "0", // No tokens to give
                ethAmount: "10000000000000000" // 0.01 ETH per claim
            },
            pinataJWT: process.env.PINATA_JWT,
            network: "base" // or "baseSepolia" for testnet
        });

        console.log("\n✅ Success!");
        console.log(`NFT Address: ${result.nft.address}`);
        console.log(`Faucet Address: ${result.faucet.address}`);
        console.log(`\n💡 Don't forget to fund your faucet with ETH!`);

    } catch (error) {
        console.error("\n❌ Error:", error.message);
        process.exit(1);
    }
}

main();
