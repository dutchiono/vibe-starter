# 📦 SDK Usage Guide

**Simple guide for using `@abyss/vibe-starter` as an NPM package.**

---

## 🚀 Quick Start

### Install
```bash
npm install abyss-vibe-starter
```

### Use It
```javascript
const { deployEverything } = require('abyss-vibe-starter');

const result = await deployEverything({
  nft: {
    name: "My NFT",
    symbol: "NFT",
    imagePath: "./assets/nft.png"
  },
  faucet: {
    tokenAddress: "0x000000000000000000000000000000000000dEaD", // BURN = ETH only
    tokenAmount: "0",
    ethAmount: "10000000000000000" // 0.01 ETH
  },
  pinataJWT: process.env.PINATA_JWT
});

console.log("NFT:", result.nft.address);
console.log("Faucet:", result.faucet.address);
```

**That's it!** 🎉

---

## 📚 API Reference

### `deployEverything(options)`
Deploy NFT + Faucet in one go. **Easiest way!**

```javascript
const result = await deployEverything({
  nft: {
    name: "My NFT",
    symbol: "NFT",
    imagePath: "./image.png",
    description: "Optional description"
  },
  faucet: {
    tokenAddress: "0x000000000000000000000000000000000000dEaD", // BURN = ETH only
    tokenAmount: "0",
    ethAmount: "10000000000000000"
  },
  pinataJWT: "your_pinata_jwt",
  network: "base" // or "baseSepolia"
});
```

### `deployNFT(options)`
Deploy just the NFT.

```javascript
const nft = await deployNFT({
  name: "My NFT",
  symbol: "NFT",
  baseURI: "ipfs://Qm..." // Your metadata URI
});
```

### `deployFaucet(options)`
Deploy just the Faucet.

```javascript
const faucet = await deployFaucet({
  tokenAddress: "0x000000000000000000000000000000000000dEaD", // BURN = ETH only
  tokenAmount: "0",
  ethAmount: "10000000000000000" // 0.01 ETH
});
```

### `uploadToIPFS(filePath, name, pinataJWT)`
Upload a file to IPFS.

```javascript
const cid = await uploadToIPFS("./image.png", "My Image", process.env.PINATA_JWT);
console.log("CID:", cid);
```

---

## 💡 Examples

See the `examples/` folder:
- `simple.js` - Easiest way to deploy
- `advanced.js` - Step-by-step deployment

---

## 🔧 Requirements

- Node.js 16+
- Hardhat project (for deployments)
- Pinata JWT (get from [pinata.cloud](https://pinata.cloud))

---

## 📖 Full Documentation

For complete docs, see [README.md](./README.md)

---

## 🔗 Links

- **NPM Package:** https://www.npmjs.com/package/abyss-vibe-starter
- **GitHub Repository:** https://github.com/fathomtheabyss/vibe-starter
- **GitHub & NPM Guide:** [GITHUB_NPM_GUIDE.md](./GITHUB_NPM_GUIDE.md) - Learn the basics

---

**Questions?** Check the main [README.md](./README.md) or open an issue on GitHub.
