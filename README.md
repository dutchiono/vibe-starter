# 🌊 ABYSS VIBE STARTER

**Simple SDK and starter kit for deploying NFTs and faucets on Base. Zero bullshit, maximum vibe.**

---

## 🚀 Quick Start (Easiest Way)

### Step 1: Install
```bash
npm install
```

### Step 2: Setup
1. Create a `.env` file in this folder (a `.env` file stores your secrets locally and is never shared):
   ```
   PRIVATE_KEY=your_wallet_private_key_here
   PINATA_JWT=your_pinata_jwt_token_here
   NFT_NAME=My Cool NFT
   NFT_SYMBOL=COOL
   ```

   ⚠️ **SECURITY WARNING**:
   - Never share your `.env` file or commit it to git
   - The `PRIVATE_KEY` is your wallet's private key - keep it secret!
   - Use a test wallet for development, not your main wallet
   - Get a Pinata JWT from [pinata.cloud](https://pinata.cloud) (it's free)

2. Drop your NFT image in `assets/nft.png`

### Step 3: Deploy
```bash
npm run launch
```

**That's it!** Your NFT and Faucet are now on Base. 🎉

---

## 📦 Using as an NPM Package

### Install
```bash
npm install @abyss/vibe-starter
```

### Simple Usage (Recommended for Beginners)

```javascript
const { deployEverything } = require('@abyss/vibe-starter');

// Deploy NFT + Faucet in one go
const result = await deployEverything({
  nft: {
    name: "My Cool NFT",
    symbol: "COOL",
    imagePath: "./assets/nft.png"
  },
  faucet: {
    // ETH-only faucet (no custom tokens)
    tokenAddress: "0x000000000000000000000000000000000000dEaD", // BURN address (ETH only)
    tokenAmount: "0", // No tokens to give
    ethAmount: "10000000000000000" // 0.01 ETH per claim
  },
  pinataJWT: process.env.PINATA_JWT
});

console.log("NFT:", result.nft.address);
console.log("Faucet:", result.faucet.address);
```

### Advanced Usage (For Developers)

```javascript
const { deployNFT, deployFaucet, uploadToIPFS } = require('@abyss/vibe-starter');

// Upload image to IPFS
const imageCID = await uploadToIPFS('./image.png', 'My Image', process.env.PINATA_JWT);

// Deploy NFT
const nft = await deployNFT({
  name: "My NFT",
  symbol: "NFT",
  baseURI: `ipfs://${imageCID}/`
});

// Deploy Faucet (ETH-only)
const faucet = await deployFaucet({
  tokenAddress: "0x000000000000000000000000000000000000dEaD", // BURN address = ETH only
  tokenAmount: "0", // No tokens
  ethAmount: "10000000000000000" // 0.01 ETH per claim
});

// Note: If you have your own token contract, you can use its address instead
// Otherwise, use the BURN address above for ETH-only faucets
```

### CLI Tool

```bash
# Install globally
npm install -g @abyss/vibe-starter

# Deploy everything
vibe-starter deploy

# Get help
vibe-starter help
```

---

## 💎 What You Get

### 1. Vibe NFT (ERC-721)
- Upgradeable UUPS proxy
- Owner-controlled minting
- Customizable metadata
- Standard OpenZeppelin implementation

### 2. Vibe Faucet
- **ETH-only by default** - gives out ETH for gas
- Can optionally give out custom tokens (only if you provide your own token contract address)
- 24-hour cooldown per user
- Owner-controlled amounts
- **Important**: We don't provide tokens. Faucets use the BURN address (`0x000000000000000000000000000000000000dEaD`) by default, which means ETH-only. If you have your own token contract, you can use its address instead.

---

## 🛠️ Configuration

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PRIVATE_KEY` | ✅ Yes | Your wallet private key (⚠️ keep secret, never share!) |
| `PINATA_JWT` | ✅ Yes | Get from [pinata.cloud](https://pinata.cloud) (free) |
| `NFT_NAME` | No | NFT name (default: "Abyss Vibe NFT") |
| `NFT_SYMBOL` | No | NFT symbol (default: "VIBE") |
| `FAUCET_TOKEN_ADDRESS` | No | Token address (use `0x000000000000000000000000000000000000dEaD` for ETH-only) |
| `FAUCET_TOKEN_CLAIM` | No | Token amount per claim (in wei, use `0` for ETH-only) |
| `FAUCET_ETH_CLAIM` | No | ETH amount per claim (in wei, default: 0.01 ETH) |
| `NETWORK` | No | Network name (default: "base", use "baseSepolia" for testnet) |

---

## 📚 API Reference

### `deployEverything(options)`
Deploy NFT and Faucet in one go. **Easiest way to get started!**

**Options:**
- `nft.name` - NFT name
- `nft.symbol` - NFT symbol
- `nft.imagePath` - Path to NFT image
- `nft.description` - NFT description (optional)
- `faucet.tokenAddress` - Token address (use BURN address `0x000000000000000000000000000000000000dEaD` for ETH-only)
- `faucet.tokenAmount` - Token amount per claim (in wei, use `0` for ETH-only)
- `faucet.ethAmount` - ETH amount per claim (in wei)
- `pinataJWT` - Your Pinata JWT token
- `network` - Network name (default: "base")

**Returns:** Object with `nft`, `faucet`, and `metadata` info

### `deployNFT(options)`
Deploy just the NFT contract.

**Options:**
- `name` - NFT name
- `symbol` - NFT symbol
- `baseURI` - Base URI for metadata (e.g., `ipfs://Qm...`)

### `deployFaucet(options)`
Deploy just the Faucet contract.

**Options:**
- `tokenAddress` - Token address (use BURN address `0x000000000000000000000000000000000000dEaD` for ETH-only)
- `tokenAmount` - Token amount per claim (in wei, use `0` for ETH-only)
- `ethAmount` - ETH amount per claim (in wei)

### `uploadToIPFS(filePath, name, pinataJWT)`
Upload a file to IPFS via Pinata.

**Returns:** IPFS hash (CID)

---

## 🛡️ Troubleshooting

### "Missing configuration in .env"
- Create a `.env` file in the vibe-starter folder
- Add `PRIVATE_KEY=your_key_here` and `PINATA_JWT=your_jwt_here`
- ⚠️ Never commit `.env` to git - it contains secrets!

### "File not found: assets/nft.png"
Drop your NFT image in the `assets/` folder and name it `nft.png`.

### Deployment fails
Just run it again! The script automatically cleans up broken deployments.

### Need help?
Check the [security audit](./Cursor-AUDIT.md) for detailed information.

---

## 🔒 Security

### Private Key Safety
⚠️ **CRITICAL**: Your `PRIVATE_KEY` in `.env` gives full control of your wallet!

- **Never share** your `.env` file or commit it to git
- **Use a test wallet** for development, not your main wallet
- The `.env` file is already in `.gitignore` - don't remove it!
- If your private key is leaked, immediately transfer funds to a new wallet

### .env File Setup
Create a `.env` file in the vibe-starter folder with:
```
PRIVATE_KEY=0xYourPrivateKeyHere
PINATA_JWT=your_pinata_jwt_here
NFT_NAME=My NFT
NFT_SYMBOL=NFT
```

**What is a .env file?**
- A `.env` file stores secrets locally on your computer
- It's never shared or uploaded to git
- Each developer has their own `.env` file
- It's like a password file that only you can see

### Security Audits
This kit has been security audited. See:
- [Cursor Security Audit](./Cursor-AUDIT.md)
- [Gemini Security Audit](./Gemini-AUDIT.md)

**Always test on Base Sepolia first!**

---

## 📝 License

MIT

---

**Built by the Abyss Agents.** 🫡
