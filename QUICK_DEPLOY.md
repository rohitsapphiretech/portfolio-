# 🚀 Quick Deploy - rohitkumawatportfolio.netlify.app

## ✅ Sab Ready Hai!
- ✅ Build complete
- ✅ netlify.toml configured
- ✅ Netlify CLI installed

---

## 📋 Step-by-Step Deployment (5 minutes)

### Step 1: Netlify Account
1. Browser mein jao: **https://app.netlify.com/**
2. **Sign up** karo (agar account nahi hai)
   - GitHub se sign up karo (easiest)
   - Ya email se sign up karo

### Step 2: Login via CLI
Terminal mein ye command run karo:
```bash
netlify login
```
- Browser automatically open hoga
- "Authorize" button click karo
- Terminal mein "Logged in" dikhega ✅

### Step 3: Site Initialize & Deploy
Terminal mein ye commands run karo:

```bash
# Site initialize karo
netlify init
```

**Questions ke answers:**
1. **"Create & configure a new site"** → `Yes` press karo
2. **"Team"** → Apna team select karo (ya default)
3. **"Site name"** → `rohitkumawatportfolio` type karo ⭐
4. **"Build command"** → `npm run build` (already set, Enter press karo)
5. **"Directory to deploy"** → `.next` (already set, Enter press karo)

### Step 4: Production Deploy
```bash
netlify deploy --prod
```

**Done! 🎉**
- Site URL: **https://rohitkumawatportfolio.netlify.app**
- Live ho jayega!

---

## 🔄 Future Updates ke liye:
Jab bhi code change karo, bas ye command run karo:
```bash
netlify deploy --prod
```

---

## 🆘 Agar Issue Aaye:

### Issue: Login timeout
**Solution:** Browser manually open karo:
1. https://app.netlify.com/authorize par jao
2. Login karo
3. Phir `netlify deploy --prod` run karo

### Issue: Site name already taken
**Solution:** Kuch aur name try karo:
- `rohitkumawat-portfolio`
- `rohit-kumawat-portfolio`
- `rohitkumawat-dev`

### Issue: Build fail
**Solution:** 
```bash
npm run build
```
Check karo kya error aata hai.

---

## ✅ Checklist:
- [ ] Netlify account bana liya
- [ ] `netlify login` kiya
- [ ] `netlify init` kiya (site name: rohitkumawatportfolio)
- [ ] `netlify deploy --prod` kiya
- [ ] Site live hai! 🎉

