#!/usr/bin/env node

/**
 * CLI tool for Abyss Vibe Starter
 *
 * Usage:
 *   vibe-starter deploy
 *   vibe-starter deploy-nft
 *   vibe-starter deploy-faucet
 */

const { deployEverything } = require("../src/sdk");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const command = process.argv[2];

async function main() {
    if (command === "deploy" || !command) {
        // Deploy everything
        const imagePath = path.join(process.cwd(), "assets", "nft.png");

        if (!fs.existsSync(imagePath)) {
            console.error("❌ Error: Drop your image in 'assets/nft.png' first!");
            process.exit(1);
        }

        if (!process.env.PINATA_JWT) {
            console.error("❌ Error: PINATA_JWT is required in .env");
            process.exit(1);
        }

        await deployEverything({
            nft: {
                name: process.env.NFT_NAME || "Abyss Vibe NFT",
                symbol: process.env.NFT_SYMBOL || "VIBE",
                imagePath: imagePath
            },
            faucet: {
                // Default to ETH-only (BURN address)
                tokenAddress: process.env.FAUCET_TOKEN_ADDRESS || "0x000000000000000000000000000000000000dEaD", // BURN = ETH only
                tokenAmount: process.env.FAUCET_TOKEN_CLAIM || "0",
                ethAmount: process.env.FAUCET_ETH_CLAIM || "10000000000000000"
            },
            pinataJWT: process.env.PINATA_JWT,
            network: process.env.NETWORK || "base"
        });
    } else if (command === "help" || command === "--help" || command === "-h") {
        console.log(`
🌊 Abyss Vibe Starter CLI

Usage:
  vibe-starter deploy          Deploy NFT + Faucet (requires assets/nft.png)
  vibe-starter help            Show this help

Environment Variables:
  PRIVATE_KEY          Your wallet private key
  PINATA_JWT           Your Pinata JWT token
  NFT_NAME             NFT name (default: "Abyss Vibe NFT")
  NFT_SYMBOL           NFT symbol (default: "VIBE")
  FAUCET_TOKEN_ADDRESS Token address (optional, use 0x000000000000000000000000000000000000dEaD for ETH-only)
  FAUCET_TOKEN_CLAIM   Token amount per claim (in wei)
  FAUCET_ETH_CLAIM     ETH amount per claim (in wei)
  NETWORK              Network name (default: "base")

For more info, visit: https://github.com/fathomtheabyss/vibe-starter
        `);
    } else {
        console.error(`❌ Unknown command: ${command}`);
        console.error("Run 'vibe-starter help' for usage information");
        process.exit(1);
    }
}

main().catch((error) => {
    console.error("❌ Error:", error.message);
    process.exit(1);
});
