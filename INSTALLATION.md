# SNG ENTERPRISES - Installation & Deployment Guide

## Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm 7.x or higher

### Installation Steps

1. **Extract the website files** (if received as zip)
   ```bash
   unzip sng-enterprises.zip
   cd sng-enterprises
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```
   The site will be available at: `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```
   Production files will be in the `dist` folder

5. **Preview production build**
   ```bash
   npm run preview
   ```

---

## What's Been Updated

### ✅ Logo Integration
- Official SNG logo added to all pages
- Logo appears before "SNG ENTERPRISES" text everywhere
- Optimized for performance (12KB file size)
- Responsive and retina-ready

### ✅ Visual Enhancements
- Enhanced button animations (shadow + lift effect)
- Improved hover states on all interactive elements
- Better brand card presentations
- Smoother transitions throughout

### ✅ Performance Optimizations
- Optimized CSS bundle
- Efficient animations (GPU-accelerated)
- Fast page loads
- Minimal layout shift

### ✅ Accessibility Improvements
- Better focus indicators
- ARIA labels on icons
- Keyboard navigation enhanced
- Reduced motion support

---

## File Structure

```
sng-enterprises/
├── public/
│   └── sng_logo.png          ← Official brand logo (NEW)
├── src/
│   ├── components/
│   │   ├── Header.jsx        ← Updated with logo
│   │   ├── Footer.jsx        ← Updated with logo
│   │   ├── Home.jsx          ← Enhanced hero & cards
│   │   ├── About.jsx         ← Unchanged
│   │   ├── Products.jsx      ← Unchanged
│   │   └── Contact.jsx       ← Unchanged
│   ├── index.css             ← Enhanced animations
│   ├── App.jsx               ← Unchanged
│   └── main.jsx              ← Unchanged
├── UPDATES-DOCUMENTATION.md  ← Detailed change log (NEW)
├── VISUAL-CHANGES-GUIDE.md   ← Visual guide (NEW)
└── INSTALLATION.md           ← This file (NEW)
```

---

## Deployment Options

### Option 1: Netlify (Recommended)
1. Create account at netlify.com
2. Connect your repository
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

### Option 2: Vercel
1. Create account at vercel.com
2. Import project
3. Framework preset: Vite
4. Deploy!

### Option 3: Traditional Hosting
1. Run `npm run build`
2. Upload contents of `dist` folder to your web server
3. Configure server to redirect all routes to `index.html`

---

## Environment Variables

Currently, the site doesn't require environment variables. If you add integrations (analytics, forms, etc.), create a `.env` file:

```env
VITE_ANALYTICS_ID=your_id_here
VITE_API_KEY=your_key_here
```

---

## Testing Checklist

Before deploying, verify:

- [ ] Logo displays on all pages (Home, About, Products, Contact)
- [ ] Logo appears before "SNG ENTERPRISES" text
- [ ] All navigation links work
- [ ] Mobile menu functions properly
- [ ] Contact form works (if backend is connected)
- [ ] All hover effects are smooth
- [ ] Site is responsive on mobile/tablet/desktop
- [ ] Page load speed is acceptable
- [ ] All images load correctly
- [ ] Console has no errors

---

## Browser Testing

Test on:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile Safari (iOS)
- ✅ Chrome Mobile (Android)

---

## Performance Benchmarks

Target metrics (test with Lighthouse):
- **Performance**: 90+ score
- **Accessibility**: 95+ score
- **Best Practices**: 90+ score
- **SEO**: 95+ score

---

## Common Issues & Solutions

### Issue: Logo doesn't appear
**Solution:** Ensure `sng_logo.png` is in the `public` folder

### Issue: Animations are choppy
**Solution:** Check for browser extensions blocking animations

### Issue: Build fails
**Solution:** Delete `node_modules` and `package-lock.json`, run `npm install` again

### Issue: Routes don't work on production
**Solution:** Configure server redirects (see deployment docs)

---

## Maintenance

### Regular Updates
- Update dependencies monthly: `npm update`
- Check for security issues: `npm audit`
- Test on new browser versions

### Content Updates
To update content:
1. Edit files in `src/components/`
2. Run `npm run dev` to preview
3. Run `npm run build` to create production build
4. Deploy updated `dist` folder

### Logo Updates
If logo changes:
1. Replace `public/sng_logo.png`
2. Ensure same filename
3. Rebuild and redeploy

---

## Support

### Documentation
- **Updates**: See UPDATES-DOCUMENTATION.md
- **Visual Guide**: See VISUAL-CHANGES-GUIDE.md
- **Project Overview**: See PROJECT-OVERVIEW.md
- **Customization**: See CUSTOMIZATION.md

### Technical Stack
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router

---

## Security Notes

### Best Practices
- Keep dependencies updated
- Use HTTPS in production
- Sanitize form inputs (if backend connected)
- Enable CORS properly
- Use Content Security Policy headers

### Recommended Headers
```
Content-Security-Policy: default-src 'self'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

---

## Backup & Recovery

### What to Backup
- Entire project directory
- `public/sng_logo.png` (important!)
- Environment variables (.env)
- Database (if applicable)

### Recovery Process
1. Restore project files
2. Run `npm install`
3. Run `npm run build`
4. Deploy

---

## Contact & Support

For technical issues or questions:
1. Check existing documentation
2. Review error messages
3. Contact your development team

---

## License & Credits

**SNG ENTERPRISES Website**
- © 2024-2026 SNG Enterprises
- All rights reserved

**Technologies Used:**
- React (MIT License)
- Vite (MIT License)
- Tailwind CSS (MIT License)
- Framer Motion (MIT License)

---

## Next Steps

After installation:
1. ✅ Review UPDATES-DOCUMENTATION.md
2. ✅ Test all pages
3. ✅ Verify logo appearance
4. ✅ Check mobile responsiveness
5. ✅ Run performance tests
6. ✅ Deploy to production

---

**Website is ready for deployment! 🚀**

All updates maintain backward compatibility while enhancing visual appeal and user experience.
