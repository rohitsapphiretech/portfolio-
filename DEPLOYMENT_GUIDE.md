# Netlify Deployment Guide - Step by Step

## Prerequisites
1. GitHub account (agar nahi hai to banao)
2. Netlify account (free hai)

## Step 1: GitHub par code push karo

### Option A: GitHub Desktop use karo (Easiest)
1. GitHub Desktop download karo: https://desktop.github.com/
2. Install karo aur login karo
3. "File" → "Add Local Repository"
4. Apna portfolio folder select karo
5. "Publish repository" click karo
6. Repository name: `my-portfolio` (ya kuch bhi)
7. "Publish repository" button click karo

### Option B: Git Command Line use karo
```bash
# Git initialize karo (agar pehle se nahi hai)
git init

# Sab files add karo
git add .

# Commit karo
git commit -m "Initial commit - Portfolio ready for deployment"

# GitHub par new repository banao (github.com par jao)
# Phir ye commands run karo:
git remote add origin https://github.com/YOUR_USERNAME/my-portfolio.git
git branch -M main
git push -u origin main
```

## Step 2: Netlify par deploy karo

### Method 1: GitHub se Direct Deploy (Recommended)
1. Netlify.com par jao: https://www.netlify.com/
2. "Sign up" karo (GitHub account se sign up karo - easiest)
3. Dashboard mein "Add new site" → "Import an existing project" click karo
4. "Deploy with GitHub" click karo
5. GitHub se authorize karo (agar pehle se nahi kiya)
6. Apni repository select karo: `my-portfolio`
7. Build settings automatically detect ho jayengi:
   - Build command: `npm run build`
   - Publish directory: `.next`
8. "Deploy site" button click karo
9. 2-3 minutes wait karo - deployment complete ho jayega!

### Method 2: Netlify CLI se Deploy (Advanced)
```bash
# Netlify CLI install karo
npm install -g netlify-cli

# Login karo
netlify login

# Deploy karo
netlify deploy --prod
```

## Step 3: Custom Domain (Optional)
1. Netlify dashboard mein apne site par click karo
2. "Domain settings" → "Add custom domain"
3. Apna domain add karo (agar hai)

## Important Notes:
- ✅ Build automatically ho jayega
- ✅ Har commit par auto-deploy hoga
- ✅ Free SSL certificate automatically milega
- ✅ Site URL: `https://your-site-name.netlify.app`

## Troubleshooting:
- Agar build fail ho: Netlify dashboard mein "Deploy logs" check karo
- Node version issue: netlify.toml mein NODE_VERSION = "20" already set hai
- Dependencies issue: NPM_FLAGS = "--legacy-peer-deps" add kiya hai

## Next Steps:
1. GitHub par code push karo
2. Netlify se connect karo
3. Deploy karo
4. Apna portfolio live ho jayega! 🎉

