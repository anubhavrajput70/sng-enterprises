# 🎨 Customization Guide - SNG ENTERPRISES Website

Complete guide to customizing your website to match your exact needs.

## 📋 Table of Contents

1. [Updating Contact Information](#updating-contact-information)
2. [Changing Colors & Branding](#changing-colors--branding)
3. [Adding/Removing Brands](#addingremoving-brands)
4. [Modifying Content](#modifying-content)
5. [Adding New Pages](#adding-new-pages)
6. [Customizing Forms](#customizing-forms)
7. [Adding Images & Media](#adding-images--media)
8. [SEO Customization](#seo-customization)

---

## 🔧 Updating Contact Information

### Header & Footer Contact Details

**File**: `src/components/Header.jsx`

Find and update:
```javascript
<a href="tel:+918126931495">+91 8126931495</a>
<a href="mailto:info@sngenterprise.com">info@sngenterprise.com</a>
```

**File**: `src/components/Footer.jsx`

Update the contact information section:
```javascript
const contactInfo = {
  person: "Deepak Rajput",
  phones: ["+91 8126931495", "+91 9718263460"],
  email: "info@sngenterprise.com",
  website: "www.sngenterprise.com",
  address: "Verma Arcade, Near Hotel Sun Park Inn, GMS Road, Dehradun"
}
```

### Contact Page

**File**: `src/components/Contact.jsx`

Update the `contactInfo` array around line 30:
```javascript
const contactInfo = [
  {
    icon: <HiUser />,
    title: 'Contact Person',
    details: ['Your Name Here'],  // ← Change this
    color: 'from-blue-500 to-blue-700'
  },
  // ... update other entries
]
```

---

## 🎨 Changing Colors & Branding

### Primary Color Scheme

**File**: `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        gold: '#D4AF37',      // ← Main brand color
        darkgold: '#B8941F',  // ← Hover/darker shade
        lightgold: '#F4E4C1', // ← Backgrounds
      },
      // Add your own colors:
      brand: {
        blue: '#0066CC',
        green: '#00CC66',
      }
    },
  },
}
```

### Using Custom Colors

After adding colors, use them in components:
```javascript
<div className="bg-brand-blue text-neutral-white">
  Your Content
</div>
```

### Logo Customization

**File**: `src/components/Header.jsx` and `src/components/Footer.jsx`

Replace the logo section:
```javascript
{/* Current Logo */}
<div className="w-12 h-12 bg-gradient-to-br from-primary-gold to-primary-darkgold">
  <span className="text-neutral-black font-bold text-xl">SNG</span>
</div>

{/* Replace with image */}
<img src="/logo.png" alt="Company Logo" className="h-12" />
```

---

## 🏢 Adding/Removing Brands

**File**: `src/components/Products.jsx`

### Add a New Brand

Find the `brands` array and add:
```javascript
const brands = [
  // ... existing brands
  {
    name: 'New Brand Name',
    category: 'Product Category',
    description: 'Brand description and what they offer',
    features: [
      'Product 1',
      'Product 2',
      'Product 3',
      'Product 4'
    ],
    color: 'from-blue-500 to-blue-700' // Choose gradient colors
  },
]
```

### Remove a Brand

Simply delete the entire brand object from the array.

### Brand Display on Homepage

**File**: `src/components/Home.jsx`

Update the `brands` array around line 25:
```javascript
const brands = [
  { name: 'Astral Pipes', description: 'Premium piping solutions' },
  { name: 'Your Brand', description: 'Your description' }, // ← Add here
  // ...
];
```

---

## ✏️ Modifying Content

### Homepage Hero Section

**File**: `src/components/Home.jsx`

```javascript
<h1 className="text-5xl md:text-7xl font-bold mb-6">
  <span className="text-gradient">SNG ENTERPRISES</span> {/* ← Change company name */}
</h1>

<p className="text-xl md:text-2xl mb-4">
  Premium Plumbing & Industrial Solutions {/* ← Change tagline */}
</p>

<p className="text-lg mb-12">
  Your company description here... {/* ← Change description */}
</p>
```

### About Page Content

**File**: `src/components/About.jsx`

Find and modify:
```javascript
// Mission statement
<p className="text-neutral-gray">
  Your mission statement here...
</p>

// Vision statement
<p className="text-neutral-gray">
  Your vision statement here...
</p>

// Values
const values = [
  {
    icon: <HiCheckCircle />,
    title: 'Your Value Title',
    description: 'Description of this core value',
  },
  // Add more values...
]
```

### Statistics Section

**File**: `src/components/Home.jsx`

```javascript
const stats = [
  { number: '500+', label: 'Happy Clients' },     // ← Change numbers
  { number: '9+', label: 'Premium Brands' },      // ← Change labels
  { number: '1000+', label: 'Products Available' },
  { number: '10+', label: 'Years Experience' },
];
```

---

## 🆕 Adding New Pages

### Step 1: Create Component

Create new file: `src/components/Services.jsx`

```javascript
import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  return (
    <div>
      <section className="py-24 bg-neutral-white">
        <div className="container-custom">
          <h1 className="section-title">Our Services</h1>
          <p>Your content here...</p>
        </div>
      </section>
    </div>
  );
};

export default Services;
```

### Step 2: Add Route

**File**: `src/App.jsx`

```javascript
import Services from './components/Services'; // ← Add import

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services" element={<Services />} /> {/* ← Add route */}
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}
```

### Step 3: Add Navigation Link

**File**: `src/components/Header.jsx`

```javascript
const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Products', path: '/products' },
  { name: 'Services', path: '/services' }, // ← Add here
  { name: 'Contact', path: '/contact' },
];
```

---

## 📝 Customizing Forms

### Contact Form Fields

**File**: `src/components/Contact.jsx`

Add new field:
```javascript
<div>
  <label htmlFor="subject" className="block text-sm font-medium mb-2">
    Subject
  </label>
  <input
    type="text"
    id="subject"
    name="subject"
    value={formData.subject}
    onChange={handleChange}
    className="w-full px-4 py-3 border rounded-sm"
    placeholder="How can we help?"
  />
</div>
```

Update state:
```javascript
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  subject: '',  // ← Add new field
  company: '',
  message: ''
});
```

### Form Submission

Replace mock submission with real API:
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const response = await fetch('https://your-api.com/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    if (response.ok) {
      setIsSubmitted(true);
      // Reset form...
    }
  } catch (error) {
    console.error('Error:', error);
  }
};
```

---

## 🖼️ Adding Images & Media

### Method 1: Local Images

1. Add image to `public/images/` folder
2. Use in component:

```javascript
<img 
  src="/images/your-image.jpg" 
  alt="Description"
  className="w-full h-auto"
/>
```

### Method 2: Background Images

**In Tailwind classes:**
```javascript
<div 
  className="bg-cover bg-center h-96"
  style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
>
  Content here
</div>
```

### Hero Section Background

**File**: `src/components/Home.jsx`

Replace the pattern with an image:
```javascript
<section 
  className="relative min-h-[80vh]"
  style={{
    backgroundImage: 'url(/images/hero-background.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}
>
  <div className="gradient-overlay" /> {/* Dark overlay */}
  {/* Content */}
</section>
```

### Product/Brand Logos

Add logos to brand cards:
```javascript
<div className="flex items-center justify-center h-16 mb-4">
  <img 
    src="/images/logos/astral.png" 
    alt="Astral Pipes"
    className="max-h-full w-auto"
  />
</div>
```

---

## 🔍 SEO Customization

### Page Titles & Meta Tags

**File**: `index.html`

```html
<head>
  <title>SNG ENTERPRISES - Your Custom Title</title>
  <meta name="description" content="Your custom description" />
  <meta name="keywords" content="plumbing, pipes, your, keywords" />
</head>
```

### Per-Page SEO (Advanced)

Install React Helmet:
```bash
npm install react-helmet-async
```

Use in components:
```javascript
import { Helmet } from 'react-helmet-async';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us - SNG ENTERPRISES</title>
        <meta name="description" content="Learn about SNG ENTERPRISES..." />
      </Helmet>
      {/* Page content */}
    </>
  );
};
```

---

## 🎯 Quick Reference

### Common File Locations

| What to Change | File Location |
|---------------|---------------|
| Contact Info | `src/components/Header.jsx`, `Footer.jsx`, `Contact.jsx` |
| Colors | `tailwind.config.js` |
| Homepage Content | `src/components/Home.jsx` |
| About Content | `src/components/About.jsx` |
| Brands/Products | `src/components/Products.jsx` |
| Navigation | `src/components/Header.jsx` |
| Routes | `src/App.jsx` |
| Global Styles | `src/index.css` |
| SEO | `index.html` |

### Tailwind Utility Classes

```javascript
// Spacing
p-4, m-4, gap-4, space-y-4

// Colors
bg-primary-gold, text-neutral-white

// Layout
flex, grid, container-custom

// Typography
text-xl, font-bold, uppercase

// Effects
hover:bg-primary-gold, transition-all, shadow-lg
```

---

## 💡 Tips

1. **Always save files** - Changes appear instantly with Vite
2. **Test on mobile** - Use browser dev tools (F12)
3. **Keep backups** - Before major changes
4. **Use comments** - Mark your customizations
5. **Check console** - For errors (F12 in browser)

---

## 📞 Need Help?

If you get stuck:
- Check browser console for errors (F12)
- Review this guide
- Contact: info@sngenterprise.com

---

**Happy Customizing! 🎨**
