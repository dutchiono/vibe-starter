const { ethers, upgrades } = require("hardhat");
const fs = require("fs");
const path = require("path");

/**
 * Deploy a VibeNFT contract
 *
 * @param {Object} options - Deployment options
 * @param {string} options.name - NFT name
 * @param {string} options.symbol - NFT symbol
 * @param {string} options.baseURI - Base URI for token metadata (e.g., "ipfs://Qm...")
 * @param {string} [options.deployerAddress] - Deployer address (optional, uses first signer if not provided)
 * @param {string} [options.deploymentPath] - Path to save deployment info (defaults to ./deployments/all-contracts.json)
 * @returns {Promise<Object>} Deployment result with contract address and instance
 *
 * @example
 * const result = await deployNFT({
 *   name: "My NFT",
 *   symbol: "NFT",
 *   baseURI: "ipfs://Qm123..."
 * });
 * console.log("NFT deployed at:", result.address);
 */
async function deployNFT(options) {
    const { name, symbol, baseURI, deployerAddress, deploymentPath } = options;

    if (!name || !symbol || !baseURI) {
        throw new Error("name, symbol, and baseURI are required");
    }

    const [deployer] = await ethers.getSigners();
    const deployerAddr = deployerAddress || deployer.address;

    console.log(`Deploying VibeNFT: ${name} (${symbol})`);
    console.log(`Base URI: ${baseURI}`);
    console.log(`Deployer: ${deployerAddr}`);

    const VibeNFT = await ethers.getContractFactory("VibeNFT");
    const nft = await upgrades.deployProxy(
        VibeNFT,
        [name, symbol, baseURI, deployerAddr],
        { initializer: 'initialize', kind: 'uups' }
    );

    await nft.waitForDeployment();
    const address = await nft.getAddress();

    console.log(`✅ VibeNFT deployed at: ${address}`);

    // Save deployment info
    const regPath = deploymentPath || path.join(process.cwd(), "deployments", "all-contracts.json");
    const regDir = path.dirname(regPath);
    if (!fs.existsSync(regDir)) {
        fs.mkdirSync(regDir, { recursive: true });
    }

    let reg = fs.existsSync(regPath) ? JSON.parse(fs.readFileSync(regPath, "utf8")) : {};
    reg.nft = address;
    reg.nftName = name;
    reg.nftSymbol = symbol;
    fs.writeFileSync(regPath, JSON.stringify(reg, null, 2));

    return {
        address,
        contract: nft,
        name,
        symbol
    };
}

/**
 * Deploy a VibeFaucet contract
 *
 * @param {Object} options - Deployment options
 * @param {string} [options.tokenAddress] - ERC20 token address (use BURN address "0x000000000000000000000000000000000000dEaD" for ETH-only)
 * @param {string} options.tokenAmount - Amount of tokens to give per claim (in wei/smallest unit)
 * @param {string} options.ethAmount - Amount of ETH to give per claim (in wei)
 * @param {string} [options.deployerAddress] - Deployer address (optional, uses first signer if not provided)
 * @param {string} [options.deploymentPath] - Path to save deployment info (defaults to ./deployments/all-contracts.json)
 * @returns {Promise<Object>} Deployment result with contract address and instance
 *
 * @example
 * // ETH-only faucet (default)
 * const result = await deployFaucet({
 *   tokenAddress: "0x000000000000000000000000000000000000dEaD", // BURN address = ETH only
 *   tokenAmount: "0",
 *   ethAmount: "10000000000000000" // 0.01 ETH
 * });
 *
 * // Or with your own token (if you have one)
 * const result2 = await deployFaucet({
 *   tokenAddress: "0xYourTokenAddress...",
 *   tokenAmount: "1000000000000000000",
 *   ethAmount: "10000000000000000"
 * });
 */
async function deployFaucet(options) {
    const { tokenAddress, tokenAmount, ethAmount, deployerAddress, deploymentPath } = options;

    if (tokenAmount === undefined || ethAmount === undefined) {
        throw new Error("tokenAmount and ethAmount are required");
    }

    const [deployer] = await ethers.getSigners();
    const deployerAddr = deployerAddress || deployer.address;
    // Default to ETH-only (BURN address)
    const tokenAddr = tokenAddress || "0x000000000000000000000000000000000000dEaD";

    console.log("Deploying VibeFaucet...");
    console.log(`Token: ${tokenAddr}`);
    console.log(`Token Amount: ${tokenAmount}`);
    console.log(`ETH Amount: ${ethAmount}`);
    console.log(`Deployer: ${deployerAddr}`);

    const VibeFaucet = await ethers.getContractFactory("VibeFaucet");
    const faucet = await upgrades.deployProxy(
        VibeFaucet,
        [tokenAddr, tokenAmount, ethAmount, deployerAddr],
        { initializer: 'initialize', kind: 'uups' }
    );

    await faucet.waitForDeployment();
    const address = await faucet.getAddress();

    console.log(`✅ VibeFaucet deployed at: ${address}`);

    // Save deployment info
    const regPath = deploymentPath || path.join(process.cwd(), "deployments", "all-contracts.json");
    const regDir = path.dirname(regPath);
    if (!fs.existsSync(regDir)) {
        fs.mkdirSync(regDir, { recursive: true });
    }

    let reg = fs.existsSync(regPath) ? JSON.parse(fs.readFileSync(regPath, "utf8")) : {};
    reg.faucet = address;
    reg.faucetToken = tokenAddr;
    reg.faucetTokenAmount = tokenAmount;
    reg.faucetEthAmount = ethAmount;
    fs.writeFileSync(regPath, JSON.stringify(reg, null, 2));

    return {
        address,
        contract: faucet,
        tokenAddress: tokenAddr,
        tokenAmount,
        ethAmount
    };
}

module.exports = {
    deployNFT,
    deployFaucet
};
