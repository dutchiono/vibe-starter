# 📦 How to Publish to NPM

Step-by-step guide to publish `abyss-vibe-starter` to npm.

---

## ✅ Prerequisites

1. **NPM Account**: Sign up at [npmjs.com](https://www.npmjs.com/signup) (it's free!)
2. **NPM CLI**: Make sure you have npm installed (`npm --version`)
3. **2FA**: npm requires 2FA for publishing (see [NPM_2FA_FIX.md](./NPM_2FA_FIX.md) if you get an error)

---

## 🚀 Publishing Steps

### Step 1: Login to NPM

```powershell
npm login
```

You'll be prompted for:
- Username
- Password
- Email
- One-time password (if you have 2FA enabled)

### Step 2: Test Locally First (Optional but Recommended)

```powershell
cd vibe-starter
npm pack
```

This creates a `.tgz` file so you can see what will be published.

### Step 3: Make Sure You're in the Right Directory

```powershell
cd vibe-starter
```

### Step 4: Publish!

```powershell
npm publish
```

**Note:** If you get a 2FA error, you need to enable 2FA on your npm account first (see [NPM_2FA_FIX.md](./NPM_2FA_FIX.md)).

### Step 5: Verify

After publishing, check:
- https://www.npmjs.com/package/abyss-vibe-starter

---

## 📋 What Gets Published

Based on `package.json`, these files will be included:
- `src/` - SDK source code
- `contracts/` - Smart contracts
- `scripts/` - Deployment scripts
- `hardhat.config.cjs` - Hardhat config
- `README.md` - Documentation
- `bin/vibe-starter.js` - CLI tool

Files excluded (via `.npmignore`):
- `node_modules/`
- `.env` files
- `deployments/`
- `artifacts/`
- Development files

---

## 🔄 Updating the Package

When you make changes:

1. **Update version** in `package.json`:
   ```json
   "version": "1.0.1"  // or 1.1.0, 2.0.0, etc.
   ```

2. **Publish again**:
   ```powershell
   npm publish
   ```

### Version Numbers
- `1.0.0` → `1.0.1` - Patch (bug fixes)
- `1.0.0` → `1.1.0` - Minor (new features, backward compatible)
- `1.0.0` → `2.0.0` - Major (breaking changes)

---

## 🐛 Troubleshooting

### "You must verify your email"
- Check your email and verify your npm account

### "You do not have permission to publish"
- Make sure you're logged in: `npm whoami`
- Verify your email on npm

### "Two-factor authentication required"
- npm requires 2FA for publishing
- See [NPM_2FA_FIX.md](./NPM_2FA_FIX.md) for how to enable it

### "Package name already exists"
- The name `abyss-vibe-starter` might be taken
- Either use a different name, or contact npm support

---

## ✅ After Publishing

Users can now install with:

```bash
npm install abyss-vibe-starter
```

Or use the CLI:

```bash
npm install -g abyss-vibe-starter
vibe-starter deploy
```

---

## 📝 Quick Checklist

Before publishing:
- [ ] Tested locally (`npm run launch` works)
- [ ] README is clear and helpful
- [ ] Version number is correct
- [ ] All examples work
- [ ] No secrets in the code
- [ ] `.npmignore` is correct
- [ ] Logged into npm (`npm whoami`)

Ready to publish? Run:
```powershell
npm publish
```

---

**That's it! Your package is now on npm.** 🎉
