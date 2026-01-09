// Load ENV
require("dotenv").config();

// Use the SDK
const { deployNFT } = require("../src/sdk");

async function main() {
    const METADATA_CID = process.env.METADATA_CID;

    if (!METADATA_CID) {
        throw new Error("METADATA_CID environment variable is required");
    }

    const baseURI = `ipfs://${METADATA_CID}/`;
    const name = process.env.NFT_NAME || "Abyss Vibe NFT";
    const symbol = process.env.NFT_SYMBOL || "VIBE";

    const result = await deployNFT({
        name,
        symbol,
        baseURI
    });

    console.log("✅ VibeNFT deployed successfully!");
    console.log(`   Address: ${result.address}`);
}

main().catch((error) => {
    console.error("❌ Deployment failed:", error.message);
    process.exit(1);
});
