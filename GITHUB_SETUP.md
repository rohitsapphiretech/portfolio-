# GitHub Setup - Quick Steps

## Step 1: GitHub Repository Banana

### Option A: GitHub Desktop (Easiest)
1. GitHub Desktop download karo: https://desktop.github.com/
2. Install karo aur login karo
3. "File" → "Add Local Repository"
4. Folder select karo: `D:\Work\my-portfolio`
5. "Publish repository" click karo
6. Repository name: `my-portfolio` (ya kuch bhi)
7. Description: "My Portfolio Website"
8. ✅ "Keep this code private" uncheck karo (public rakhna better hai)
9. "Publish repository" click karo

### Option B: GitHub Website se
1. https://github.com par jao
2. Login karo (ya sign up karo)
3. Top right corner mein "+" icon → "New repository" click karo
4. Repository name: `my-portfolio`
5. Description: "My Portfolio Website"
6. ✅ Public select karo
7. ❌ "Initialize with README" uncheck karo
8. "Create repository" click karo

### Option C: Command Line se
```bash
# Git initialize (agar pehle se nahi hai)
git init

# Sab files add karo
git add .

# Commit karo
git commit -m "Initial commit - Portfolio ready"

# GitHub par new repo banao (website se)
# Phir ye commands run karo:
git remote add origin https://github.com/YOUR_USERNAME/my-portfolio.git
git branch -M main
git push -u origin main
```

---

## Step 2: Netlify se Connect

1. Netlify par wapas jao: https://app.netlify.com/
2. "Configure Netlify on GitHub" button click karo
3. GitHub authorize karo
4. Repository select karo: `my-portfolio`
5. Build settings automatically detect ho jayengi:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. "Deploy site" click karo
7. Site name: `rohitkumawatportfolio` type karo
8. Deploy! ✅

---

## ✅ Done!
- Site URL: https://rohitkumawatportfolio.netlify.app
- Har commit par automatically deploy hoga!

