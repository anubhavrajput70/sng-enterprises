# Deployment Guide - SNG ENTERPRISES Website

This guide covers deploying your SNG ENTERPRISES website to various hosting platforms.

## 📋 Pre-Deployment Checklist

- [ ] All dependencies installed (`npm install`)
- [ ] Build succeeds without errors (`npm run build`)
- [ ] All links and contact information verified
- [ ] Images optimized
- [ ] SEO meta tags updated
- [ ] Google Analytics (if needed) configured
- [ ] Contact form backend configured (if using)

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

**Why Vercel?**
- Zero-config deployment
- Automatic HTTPS
- Global CDN
- Automatic deployments from Git

**Steps:**

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
npm run build
vercel
```

3. Follow the prompts and your site will be live!

**Or deploy via GitHub:**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and deploy

### Option 2: Netlify

1. Build the project:
```bash
npm run build
```

2. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

3. Deploy:
```bash
netlify deploy --prod
```

**Or via Netlify Dashboard:**
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `dist` folder
3. Your site is live!

### Option 3: GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/sng-enterprises",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/sng-enterprises/',
  // ... rest of config
})
```

4. Deploy:
```bash
npm run deploy
```

### Option 4: Traditional Web Hosting (cPanel/Shared Hosting)

1. Build the project:
```bash
npm run build
```

2. Upload the contents of the `dist` folder to your hosting:
   - Via FTP/SFTP
   - Via cPanel File Manager
   - Via hosting control panel

3. Point your domain to the uploaded files

4. Ensure `.htaccess` is configured for SPA routing:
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

## 🔧 Environment Variables

If you need environment variables, create a `.env` file:

```env
VITE_API_URL=https://api.example.com
VITE_GOOGLE_MAPS_KEY=your_key_here
```

Access them in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## 📧 Contact Form Configuration

The current contact form is client-side only. For production, you'll need a backend:

### Option A: FormSpree
1. Sign up at [formspree.io](https://formspree.io)
2. Update form action in `Contact.jsx`:
```javascript
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option B: Netlify Forms
1. Add `netlify` attribute to form:
```javascript
<form name="contact" method="POST" data-netlify="true">
  <input type="hidden" name="form-name" value="contact" />
  {/* rest of form */}
</form>
```

### Option C: Custom Backend
Create an API endpoint and update the `handleSubmit` function in `Contact.jsx`

## 🗺️ Google Maps Configuration

Update the Google Maps embed in `Contact.jsx` with accurate coordinates:

1. Find your location on Google Maps
2. Right-click and select "What's here?"
3. Copy the coordinates
4. Update the iframe src URL

## 📊 Analytics Setup

### Google Analytics

1. Add to `index.html` in `<head>`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 🔍 SEO Optimization

1. **Generate sitemap.xml**:
```bash
npm install --save-dev vite-plugin-sitemap
```

2. **Add to vite.config.js**:
```javascript
import sitemap from 'vite-plugin-sitemap';

export default defineConfig({
  plugins: [
    react(),
    sitemap({
      hostname: 'https://www.sngenterprise.com'
    })
  ]
})
```

3. **Create robots.txt** in `public/`:
```
User-agent: *
Allow: /
Sitemap: https://www.sngenterprise.com/sitemap.xml
```

## 🔒 Security Headers

Add to Netlify (`netlify.toml`):
```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

Or for Vercel (`vercel.json`):
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        }
      ]
    }
  ]
}
```

## 🎯 Custom Domain Setup

1. **Purchase domain** (if not already owned)
2. **Update DNS settings**:
   - For Vercel/Netlify: Add provided nameservers
   - For traditional hosting: Point A record to server IP
3. **Configure in platform**:
   - Add custom domain in platform settings
   - Enable HTTPS/SSL (usually automatic)

## 📱 Progressive Web App (Optional)

To make it a PWA:

1. Install plugin:
```bash
npm install vite-plugin-pwa -D
```

2. Configure in `vite.config.js`
3. Add manifest.json
4. Register service worker

## ✅ Post-Deployment

- [ ] Test all pages and links
- [ ] Verify contact form works
- [ ] Check mobile responsiveness
- [ ] Test page load speed (Google PageSpeed Insights)
- [ ] Verify SEO (Google Search Console)
- [ ] Set up monitoring/analytics
- [ ] Create backups

## 🆘 Troubleshooting

**Issue**: Blank page after deployment
- Check browser console for errors
- Verify `base` in vite.config.js matches deployment path
- Ensure all paths are relative

**Issue**: 404 on page refresh
- Configure server for SPA routing (see hosting-specific section)

**Issue**: Assets not loading
- Check asset paths are relative
- Verify build completed successfully
- Clear CDN cache if using one

## 📞 Support

For deployment assistance:
- Email: info@sngenterprise.com
- Phone: +91 8126931495

---

**Happy Deploying! 🚀**
