# 🔐 Fix: NPM 2FA Required

The error says you need **Two-Factor Authentication** or a **granular access token** to publish.

---

## ✅ Option 1: Enable 2FA (Recommended)

### Step 1: Go to npm settings
1. Visit: https://www.npmjs.com/settings/YOUR_USERNAME/security
2. Or: npmjs.com → Click your profile → "Access Tokens" or "Two-Factor Authentication"

### Step 2: Enable 2FA
1. Click "Enable 2FA" or "Set up two-factor authentication"
2. Choose your method:
   - **Authenticator app** (Google Authenticator, Authy, etc.) - Recommended
   - **SMS** - Less secure
3. Follow the setup instructions
4. Scan QR code or enter code from npm

### Step 3: Try Publishing Again
```powershell
npm publish --access public
```

When prompted, enter your 2FA code.

---

## ✅ Option 2: Use Granular Access Token (Alternative)

If you don't want to enable 2FA, you can create a token with publish permissions.

### Step 1: Create Token
1. Go to: https://www.npmjs.com/settings/YOUR_USERNAME/access-tokens
2. Click "Generate New Token"
3. Select:
   - **Token type**: "Granular Access Token"
   - **Expiration**: Choose your preference
   - **Packages**: Select "abyss" scope (or create the org first)
   - **Permissions**: Enable "Read and Publish"
4. Click "Generate Token"
5. **Copy the token immediately** (you won't see it again!)

### Step 2: Use Token to Login
```powershell
npm login --auth-type=legacy
```

When prompted:
- Username: your npm username
- Password: **paste your token here** (not your password!)
- Email: your email

### Step 3: Publish
```powershell
npm publish --access public
```

---

## 🎯 Quick Fix (Easiest)

**Just enable 2FA:**
1. Go to https://www.npmjs.com/settings/YOUR_USERNAME/security
2. Enable 2FA with an authenticator app
3. Run `npm publish --access public` again
4. Enter 2FA code when prompted

**That's it!** 2FA is required by npm for security, so you'll need it anyway.

---

## 📝 Note

If the package name `@abyss/vibe-starter` requires an organization:
1. Create the "abyss" organization on npm first
2. Or change the package name to something without a scope (like `abyss-vibe-starter`)

But try 2FA first - that's usually the issue!
