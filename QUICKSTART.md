# 🚀 Quick Start Guide - SNG ENTERPRISES Website

## Welcome!

This guide will help you get the SNG ENTERPRISES website up and running in minutes.

## 📋 What You Need

- A computer with internet connection
- Node.js installed (Download from: https://nodejs.org/)
- A code editor (VS Code recommended: https://code.visualstudio.com/)

## 🎯 Step-by-Step Setup

### Step 1: Extract the Files

Extract the `sng-enterprises` folder to your desired location on your computer.

### Step 2: Open Terminal/Command Prompt

**Windows:**
- Press `Windows + R`
- Type `cmd` and press Enter

**Mac:**
- Press `Command + Space`
- Type `terminal` and press Enter

**Linux:**
- Press `Ctrl + Alt + T`

### Step 3: Navigate to Project Folder

```bash
cd path/to/sng-enterprises
```

Example:
```bash
cd C:\Users\YourName\Desktop\sng-enterprises    # Windows
cd ~/Desktop/sng-enterprises                     # Mac/Linux
```

### Step 4: Install Dependencies

```bash
npm install
```

This will take 2-3 minutes. Wait for it to complete.

### Step 5: Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### Step 6: View Your Website

Open your browser and go to:
```
http://localhost:3000
```

🎉 **Congratulations!** Your website is now running!

## 🎨 Making Changes

### Update Contact Information

1. Open `src/components/Contact.jsx`
2. Find the `contactInfo` array
3. Update phone numbers, email, and address
4. Save the file
5. The browser will auto-refresh!

### Change Colors

1. Open `tailwind.config.js`
2. Modify the colors under `theme.extend.colors`
3. Save and see changes instantly

### Add/Edit Content

- **Homepage**: `src/components/Home.jsx`
- **About Page**: `src/components/About.jsx`
- **Products Page**: `src/components/Products.jsx`
- **Contact Page**: `src/components/Contact.jsx`

## 🏗️ Building for Production

When you're ready to deploy:

```bash
npm run build
```

This creates a `dist` folder with optimized files ready for deployment.

## 📁 Project Structure

```
sng-enterprises/
├── src/
│   ├── components/     ← Your pages and components
│   ├── App.jsx        ← Main app file
│   └── index.css      ← Global styles
├── public/            ← Static files (images, etc.)
├── index.html         ← Main HTML file
└── package.json       ← Project configuration
```

## 🆘 Troubleshooting

### "npm: command not found"
- Install Node.js from https://nodejs.org/

### Port 3000 already in use
- Stop other applications using port 3000
- Or change port in `vite.config.js`

### Changes not showing
- Save the file
- Wait 1-2 seconds for auto-refresh
- Or manually refresh browser (Ctrl+R or Cmd+R)

### Module not found error
- Run `npm install` again
- Delete `node_modules` folder and run `npm install`

## 📞 Need Help?

Contact SNG ENTERPRISES:
- Email: info@sngenterprise.com
- Phone: +91 8126931495

## 📚 Next Steps

1. Read `README.md` for detailed documentation
2. Check `DEPLOYMENT.md` for hosting options
3. Customize content for your business
4. Deploy to production!

## ✅ Quick Commands Reference

```bash
npm install          # Install dependencies
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
```

---

**Happy Building! 🎊**

Built for SNG ENTERPRISES with ❤️
