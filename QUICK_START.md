# 🚀 Quick Start Guide

**The fastest way to deploy your NFT and Faucet on Base.**

---

## Option 1: Use as Template (Easiest for Beginners)

### 1. Setup
```bash
# Install dependencies
npm install

# Create .env file (stores secrets locally, never commit to git!)
# Create a file named ".env" in this folder with:
PRIVATE_KEY=your_private_key_here
PINATA_JWT=your_pinata_jwt_here
NFT_NAME=My NFT
NFT_SYMBOL=NFT
```

⚠️ **Security**:
- The `.env` file stores your secrets locally
- Never share it or commit it to git
- Use a test wallet, not your main wallet
- Get Pinata JWT from [pinata.cloud](https://pinata.cloud) (free)

### 2. Add Your Image
Drop your NFT image in `assets/nft.png`

### 3. Deploy
```bash
npm run launch
```

**Done!** 🎉

---

## Option 2: Use as NPM Package

### 1. Install
```bash
npm install abyss-vibe-starter
```

### 2. Use in Your Code
```javascript
const { deployEverything } = require('abyss-vibe-starter');

const result = await deployEverything({
  nft: {
    name: "My NFT",
    symbol: "NFT",
    imagePath: "./assets/nft.png"
  },
  faucet: {
    // ETH-only faucet (no custom tokens)
    tokenAddress: "0x000000000000000000000000000000000000dEaD", // BURN address = ETH only
    tokenAmount: "0",
    ethAmount: "10000000000000000" // 0.01 ETH
  },
  pinataJWT: process.env.PINATA_JWT
});

console.log("NFT:", result.nft.address);
```

### 3. Or Use CLI
```bash
# Install globally
npm install -g abyss-vibe-starter

# Deploy
vibe-starter deploy
```

---

## 📋 What You Need

1. **Private Key** - Your Base wallet private key (⚠️ keep secret, use test wallet!)
2. **Pinata JWT** - Get from [pinata.cloud](https://pinata.cloud) (free, just sign up)
3. **NFT Image** - Your NFT image file (PNG, JPG, etc.) - drop it in `assets/nft.png`

---

## 💡 Pro Tips

- **Test First**: Use `baseSepolia` testnet before mainnet (set `NETWORK=baseSepolia` in .env)
- **Fund Faucet**: After deployment, send ETH to the faucet address (faucets are ETH-only by default)
- **Check Deployments**: See `deployments/all-contracts.json` for addresses
- **No Custom Tokens**: Faucets give ETH only unless you provide your own token contract address

---

## 🆘 Need Help?

- Check the [README](./README.md) for full documentation
- See [examples](./examples/) for code samples
- Review [security audits](./Cursor-AUDIT.md) for details
- **New to GitHub/NPM?** See [GITHUB_NPM_GUIDE.md](./GITHUB_NPM_GUIDE.md)

---

## 🔗 Quick Links

- **NPM Package:** https://www.npmjs.com/package/abyss-vibe-starter
- **GitHub Repo:** https://github.com/fathomtheabyss/vibe-starter
- **GitHub & NPM Guide:** [GITHUB_NPM_GUIDE.md](./GITHUB_NPM_GUIDE.md)

---

**That's it! You're ready to vibe.** 🌊
