# 🚀 Netlify Deployment Guide - Dream Recommendation System

Complete step-by-step guide to deploy your documentation website to Netlify with a permanent, live URL.

---

## 📋 Overview

This guide will help you:
1. ✅ Create a GitHub repository
2. ✅ Push your code to GitHub
3. ✅ Connect to Netlify
4. ✅ Deploy your website
5. ✅ Get a permanent live URL

**Estimated time: 10-15 minutes**

---

## 🔧 Step 1: Create GitHub Repository

### Option A: Using GitHub Web Interface (Easiest)

1. **Go to GitHub New Repository**
   - Open: https://github.com/new
   - Or click your profile → "Your repositories" → "New"

2. **Fill in Repository Details**
   ```
   Repository name: dream-recommendation-docs
   Description: Professional documentation website for the Dream Recommendation System skill
   Visibility: Public
   ```

3. **Repository Settings**
   - ☐ Do NOT check "Initialize this repository with a README"
   - ☐ Do NOT add .gitignore
   - ☐ Do NOT add license
   - Click "Create repository"

4. **You'll see a page with setup instructions**
   - Keep this page open, you'll need the commands

---

## 🔐 Step 2: Create GitHub Personal Access Token

This token allows you to push code without entering your password.

1. **Go to GitHub Settings**
   - Open: https://github.com/settings/tokens/new
   - Or: Profile → Settings → Developer settings → Personal access tokens → Tokens (classic)

2. **Create New Token**
   ```
   Token name: dream-recommendation-docs-deploy
   Expiration: 90 days (or longer if you prefer)
   ```

3. **Select Scopes**
   - Check: ✅ repo (Full control of private repositories)
   - This includes: repo:status, repo_deployment, public_repo, etc.

4. **Generate Token**
   - Click "Generate token"
   - **IMPORTANT: Copy the token immediately**
   - You won't see it again!
   - Save it somewhere safe (you'll need it in Step 3)

---

## 📤 Step 3: Push Code to GitHub

You have two options: Command Line or GitHub Desktop

### Option A: Command Line (Recommended)

1. **Open Terminal/Command Prompt**
   - On Windows: Open "Command Prompt" or "PowerShell"
   - On Mac/Linux: Open "Terminal"

2. **Navigate to Project Directory**
   ```bash
   cd /home/ubuntu/dream-recommendation-docs
   ```

3. **Configure Git (First Time Only)**
   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "your.email@example.com"
   ```

4. **Add GitHub as Remote**
   ```bash
   git remote add origin https://github.com/elohimgers-png/dream-recommendation-docs.git
   ```

5. **Set Main Branch**
   ```bash
   git branch -M main
   ```

6. **Push to GitHub**
   ```bash
   git push -u origin main
   ```

7. **Enter Credentials**
   - Username: `elohimgers-png`
   - Password: Paste your Personal Access Token (from Step 2)

**Success!** Your code is now on GitHub.

### Option B: GitHub Desktop (Visual)

1. **Download GitHub Desktop**
   - Go to: https://desktop.github.com
   - Download and install

2. **Sign In**
   - Open GitHub Desktop
   - Click "Sign in to GitHub.com"
   - Use your GitHub credentials

3. **Add Local Repository**
   - Click "File" → "Add Local Repository"
   - Browse to: `/home/ubuntu/dream-recommendation-docs`
   - Click "Add Repository"

4. **Publish to GitHub**
   - Click "Publish repository" button
   - Repository name: `dream-recommendation-docs`
   - Description: "Professional documentation website for the Dream Recommendation System skill"
   - Make sure "Keep this code private" is UNCHECKED
   - Click "Publish Repository"

**Success!** Your code is now on GitHub.

---

## 🌐 Step 4: Deploy to Netlify

### Step 4A: Create Netlify Account

1. **Go to Netlify**
   - Open: https://netlify.com

2. **Sign Up with GitHub**
   - Click "Sign up"
   - Click "GitHub"
   - Click "Authorize netlify-app"
   - Complete the GitHub authorization

3. **You're now logged into Netlify**

### Step 4B: Create New Site

1. **Click "Add new site"**
   - Or go to: https://app.netlify.com/teams/your-team/sites

2. **Select "Import an existing project"**
   - Click "Import an existing project"

3. **Connect to GitHub**
   - Click "GitHub"
   - Find and click your `dream-recommendation-docs` repository
   - Click "Install"

4. **Configure Build Settings**
   ```
   Build command: npm run build
   Publish directory: dist
   ```
   - Netlify should auto-detect these
   - If not, enter them manually

5. **Deploy Site**
   - Click "Deploy site"
   - Netlify will start building your site
   - This takes 2-5 minutes

6. **Wait for Deployment**
   - You'll see a progress indicator
   - Once complete, you'll get a live URL!

---

## ✅ Step 5: Your Site is Live!

### What You'll See

After deployment completes:
- **Site URL**: Something like `dream-recommendation-docs-abc123.netlify.app`
- **Status**: "Published"
- **Build Status**: "Passed"

### Access Your Website

1. **Click the Site URL** to visit your live website
2. **Share the URL** with others
3. **Test all pages** to make sure everything works

---

## 🎯 Optional: Custom Domain

Want a custom domain like `dreamrecommendations.com`?

### Step 1: Buy a Domain
- Go to: https://www.namecheap.com or https://domains.google.com
- Search for your desired domain
- Purchase it

### Step 2: Connect to Netlify
1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Enter your domain name
4. Follow DNS configuration instructions
5. Update nameservers at your domain registrar

**Your custom domain will be live in 24-48 hours!**

---

## 🔄 Automatic Deployments

After connecting to Netlify:
- **Every time you push to GitHub**, Netlify automatically rebuilds and deploys
- No manual steps needed!
- You'll see deployment status in Netlify dashboard

### To Update Your Site:
```bash
# Make changes to your code
git add .
git commit -m "Update documentation"
git push origin main
# Netlify automatically deploys!
```

---

## 🐛 Troubleshooting

### Build Fails
**Problem**: Netlify shows "Build failed"
**Solution**:
1. Click on the failed deployment
2. Check the build logs
3. Common issues:
   - Node version mismatch: Update Node to v22
   - Missing dependencies: Run `npm install` locally
   - Wrong build command: Should be `npm run build`

### Site Shows 404
**Problem**: Pages show "Page not found"
**Solution**:
- Netlify should auto-detect SPA routing
- If not, it's already configured in `netlify.toml`
- Try clearing browser cache (Ctrl+Shift+Delete)

### Slow Performance
**Problem**: Site loads slowly
**Solution**:
- Check Netlify analytics
- Verify assets are being cached
- Check bundle size: `npm run build` locally

### Can't Push to GitHub
**Problem**: "Authentication failed"
**Solution**:
1. Check your Personal Access Token is correct
2. Token may have expired (create a new one)
3. Make sure you're using the token as password, not your GitHub password

---

## 📊 Monitor Your Deployment

### Netlify Dashboard
- **Deployments**: See all deployment history
- **Analytics**: Track page views and performance
- **Functions**: Add serverless functions (optional)
- **Forms**: Collect form submissions (optional)

### GitHub Integration
- **Automatic builds**: On every push
- **Preview deployments**: For pull requests
- **Deployment status**: Shows in GitHub

---

## 🎉 Success!

Your Dream Recommendation System documentation website is now:
- ✅ Live on the internet
- ✅ Automatically deployed from GitHub
- ✅ Accessible 24/7
- ✅ Fast and reliable
- ✅ Easy to update

---

## 📞 Need Help?

### Common Resources
- Netlify Docs: https://docs.netlify.com
- GitHub Docs: https://docs.github.com
- Vite Docs: https://vitejs.dev

### Contact
- Email: gfumbuka@eacthinktank.org
- GitHub: https://github.com/elohimgers-png

---

## 🔒 Security Notes

- **Never share your Personal Access Token**
- **Keep your GitHub credentials private**
- **Use HTTPS** (automatic with Netlify)
- **Enable two-factor authentication** on GitHub for extra security

---

**Good luck with your deployment! 🚀**
