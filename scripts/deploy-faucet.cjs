// Load ENV
require("dotenv").config();

// Use the SDK
const { deployFaucet } = require("../src/sdk");

async function main() {
    // Default to ETH-only (BURN address)
    // Users can set FAUCET_TOKEN_ADDRESS if they have their own token contract
    const tokenAddress = process.env.FAUCET_TOKEN_ADDRESS || "0x000000000000000000000000000000000000dEaD"; // BURN = ETH only
    const tokenAmount = process.env.FAUCET_TOKEN_CLAIM || "0";
    const ethAmount = process.env.FAUCET_ETH_CLAIM || "10000000000000000"; // 0.01 ETH default

    const result = await deployFaucet({
        tokenAddress,
        tokenAmount,
        ethAmount
    });

    console.log("✅ VibeFaucet deployed successfully!");
    console.log(`   Address: ${result.address}`);
    console.log(`   Token: ${result.tokenAddress}`);
    console.log(`   Token Amount: ${result.tokenAmount}`);
    console.log(`   ETH Amount: ${result.ethAmount}`);
}

main().catch((error) => {
    console.error("❌ Deployment failed:", error.message);
    process.exit(1);
});
