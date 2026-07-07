# Deployment Guide

This document provides instructions for deploying the Dream Recommendation System documentation website to various hosting platforms.

## Quick Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest option for deploying Vite applications with automatic deployments on git push.

#### Steps:

1. **Create a GitHub Repository**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/dream-recommendation-docs.git
   git branch -M main
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to https://vercel.com/new
   - Select "Import Git Repository"
   - Paste your GitHub repository URL
   - Click "Import"
   - Vercel will auto-detect Vite configuration
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

**Result:** Your site will be live at `your-project.vercel.app`

---

### Option 2: Netlify

Netlify offers similar functionality with a simple deployment process.

#### Steps:

1. **Push to GitHub** (same as above)

2. **Connect to Netlify**
   - Go to https://netlify.com
   - Click "New site from Git"
   - Select GitHub and authorize
   - Choose your repository
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

3. **Custom Domain (Optional)**
   - In Netlify dashboard, go to Domain settings
   - Add your custom domain
   - Update DNS records

**Result:** Your site will be live at `your-project.netlify.app`

---

### Option 3: GitHub Pages

Free hosting directly from GitHub, perfect for documentation sites.

#### Steps:

1. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     base: '/dream-recommendation-docs/',
     // ... rest of config
   })
   ```

2. **Build and Deploy**
   ```bash
   npm run build
   git add dist
   git commit -m "Deploy to GitHub Pages"
   git push origin main
   ```

3. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "GitHub Pages"
   - Select "Deploy from a branch"
   - Choose "main" branch and "/root" folder
   - Click "Save"

**Result:** Your site will be live at `https://YOUR_USERNAME.github.io/dream-recommendation-docs/`

---

### Option 4: Traditional Web Hosting

For traditional hosting (cPanel, etc.):

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload dist folder**
   - Connect via FTP/SFTP
   - Upload contents of `dist/` folder to your web root
   - Ensure `.htaccess` is configured for SPA routing

3. **.htaccess Configuration**
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

---

## Environment Variables

The website doesn't require any environment variables for basic functionality. All configuration is static.

## Performance Optimization

### Pre-deployment Checklist

- [ ] Run `npm run build` and verify no errors
- [ ] Test locally with `npm run preview`
- [ ] Check bundle size: `npm run build -- --analyze`
- [ ] Verify all links work
- [ ] Test on mobile devices
- [ ] Check SEO meta tags
- [ ] Verify analytics tracking (if added)

### Optimization Tips

1. **Image Optimization**
   - Use WebP format where possible
   - Optimize image sizes
   - Use lazy loading

2. **Code Splitting**
   - Vite automatically code-splits by route
   - Monitor bundle size

3. **Caching**
   - Static assets have long cache TTL
   - HTML files have short cache TTL

## Monitoring & Maintenance

### Post-Deployment

1. **Monitor Performance**
   - Check Core Web Vitals
   - Monitor error rates
   - Track page load times

2. **Update Content**
   - Keep documentation up-to-date
   - Add new features as they're released
   - Fix broken links regularly

3. **Security**
   - Keep dependencies updated
   - Monitor for vulnerabilities
   - Use HTTPS (automatic on Vercel/Netlify)

## Troubleshooting

### Build Fails
- Check Node version compatibility
- Verify all dependencies are installed
- Review build logs for errors

### Routes Not Working
- Ensure SPA routing is configured
- Check `.htaccess` or server configuration
- Verify `base` path in vite.config.js

### Slow Performance
- Analyze bundle size
- Check for large dependencies
- Enable gzip compression
- Use CDN for static assets

## Support

For deployment-specific issues:
- Vercel: https://vercel.com/support
- Netlify: https://docs.netlify.com
- GitHub Pages: https://docs.github.com/en/pages

For website-specific issues:
- Email: gfumbuka@eacthinktank.org
