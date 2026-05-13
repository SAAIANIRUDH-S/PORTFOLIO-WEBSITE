# SAAIANIRUDH S — Developer Portfolio

A premium, futuristic developer portfolio built with Next.js, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## ☁️ Deploy to Vercel

1. Push code to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Click Deploy — no configuration needed!

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css       # Global styles, CSS variables, animations
│   ├── layout.tsx        # Root layout with SEO metadata
│   └── page.tsx          # Main page assembling all sections
├── components/
│   ├── Cursor.tsx        # Custom animated cursor
│   ├── Navbar.tsx        # Fixed navigation with scroll detection
│   ├── Hero.tsx          # Hero with typing animation & particles
│   ├── About.tsx         # About section
│   ├── Skills.tsx        # Skills with animated progress bars
│   ├── CP.tsx            # Competitive programming stats
│   ├── Experience.tsx    # Timeline work experience
│   ├── Projects.tsx      # Project cards with tech badges
│   ├── Certifications.tsx# Certification cards
│   ├── Contact.tsx       # Contact form + social links
│   └── Footer.tsx        # Footer
├── public/
│   └── resume.pdf        # Add your resume here!
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## 🎨 Design System

- **Fonts**: Orbitron (display) + Syne (body) + JetBrains Mono (code)
- **Theme**: Dark mode futuristic with glassmorphism
- **Accent colors**: Cyan `#00d4ff`, Purple `#7b5ea7`, Green `#00ff88`
- **Effects**: Custom cursor, particle animation, scan line, glow effects

## ⚡ Features

- ✅ Framer Motion animations with staggered reveals
- ✅ Typing animation cycling through roles
- ✅ Animated particle background
- ✅ Count-up number animations
- ✅ Glassmorphism cards with hover effects
- ✅ Custom animated cursor
- ✅ Vertical experience timeline
- ✅ Competitive programming stats showcase
- ✅ Fully responsive mobile design
- ✅ SEO optimized with metadata
- ✅ Smooth scroll navigation
- ✅ Contact form

## 📝 Customization

- Replace `public/resume.pdf` with your actual resume
- Update contact form to use [EmailJS](https://emailjs.com) for real submissions
- All content is in the component files for easy editing
