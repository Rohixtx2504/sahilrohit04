# Sahil & Rohit — Responsive Portfolio Website

A modern, fully responsive portfolio website built with clean **HTML5, CSS3, and Vanilla JavaScript** — zero build step required and ready to deploy on **GitHub Pages**.

## Features
- **Fully Responsive (320px → 4K):** Mobile-first CSS Grid & Flexbox layouts with zero horizontal overflow.
- **Mobile Navigation Drawer:** Accessible slide-out drawer with backdrop overlay, `Escape` key support, and `44×44px` touch targets.
- **Dark / Light Theme Switcher:** Persisted via `localStorage` with CSS custom properties.
- **Interactive Project Showcase:** Filter projects by category (`All`, `Full-Stack`, `Frontend`, `UI / UX`) and open detailed project modals.
- **Contact Form Validation:** Client-side validation with live ARIA status feedback.
- **Accessibility & Performance:** Semantic HTML5 landmarks, skip-to-content link, `clamp()` fluid typography, and `prefers-reduced-motion` support.

## Project Structure
```text
sahilrohit04/
├── index.html       # Semantic page structure & sections
├── css/
│   └── styles.css   # Fluid responsive styles, dark/light themes & breakpoints
├── js/
│   └── main.js      # Theme toggle, mobile drawer, filters, modal & form validation
└── README.md
```

## Live Preview (GitHub Pages)
1. Open **Settings → Pages** in this GitHub repository.
2. Under **Build and deployment**, choose **Deploy from a branch** → select `main` and `/ (root)`.
3. Save to publish your site at `https://rohixtx2504.github.io/sahilrohit04/`.
