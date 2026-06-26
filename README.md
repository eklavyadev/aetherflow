<div align="center">
  <h1>AetherFlow</h1>
  <p><strong>AI-Powered Data Automation Platform</strong></p>
  <p>Automate data workflows using AI agents with structured extraction, real-time validations, LLM orchestration, and smart routing.</p>
</div>

---

## Overview

AetherFlow is a premium, production-ready AI SaaS landing page built for an AI-powered data automation platform. It features a modern, dark-themed design with glassmorphism effects, Three.js 3D animations, and a matrix-driven pricing engine.

**Author:** Eklavya Chandra Singh  
**Tech Stack:** React, TypeScript, Tailwind CSS, Three.js, Vite

---

## Features

### Core Functionality
- **Hero Section** - Animated dashboard with live metrics and Three.js interactive grid background
- **Trusted By** - Infinite marquee of company logos
- **Feature Showcase** - Bento grid on desktop, automatically transforms to accordion on mobile with state persistence
- **Interactive Architecture** - SVG-based workflow visualization with animated connection lines
- **Matrix-Driven Pricing Engine** - Dynamic pricing with currency switching (INR/USD/EUR) and billing toggle (Monthly/Annual)
- **Customer Testimonials** - Premium testimonial cards
- **Animated Metrics** - Intersection Observer-based counting animations
- **FAQ** - Accessible accordion with keyboard support and ARIA labels
- **CTA Section** - Strong conversion-focused call-to-action
- **Footer** - Navigation, social icons, and copyright

### Technical Highlights
- **Three.js Integration** - Interactive 3D particle grid with ripple effects and mouse interaction
- **Responsive Design** - Perfect layouts for mobile, tablet, laptop, and desktop
- **Performance Optimized** - Lazy loading, minimal re-renders with React.memo, useMemo, useCallback
- **SEO Optimized** - Complete meta tags, Open Graph, Twitter cards, semantic HTML
- **Accessibility** - Keyboard navigation, ARIA labels, proper color contrast, screen reader friendly
- **No External Animation Libraries** - All animations built with CSS transitions, keyframes, and Web Animations API

---

## Tech Stack

- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 4
- **3D Graphics:** Three.js
- **Icons:** Lucide React
- **Fonts:** JetBrains Mono (headers), Inter (body)

---

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/eklavyadev/aetherflow.git
   cd aetherflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Add your API keys to `.env` if required.

4. **Run the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

---

## Project Structure

```
aetherflow/
├── src/
│   ├── components/
│   │   ├── Accordion.tsx          # Accessible accordion component
│   │   ├── Architecture.tsx       # Interactive workflow visualization
│   │   ├── BentoGrid.tsx          # Desktop feature grid
│   │   ├── BillingToggle.tsx      # Monthly/Annual billing switcher
│   │   ├── CTA.tsx                # Call-to-action section
│   │   ├── CurrencySwitcher.tsx   # INR/USD/EUR currency selector
│   │   ├── FAQ.tsx                # FAQ accordion
│   │   ├── Features.tsx           # Feature showcase container
│   │   ├── Footer.tsx             # Footer with navigation
│   │   ├── Header.tsx             # Navigation header
│   │   ├── Hero.tsx               # Hero section with Three.js
│   │   ├── Metrics.tsx            # Animated counter metrics
│   │   ├── Pricing.tsx            # Pricing section container
│   │   ├── PricingCard.tsx        # Individual pricing card
│   │   ├── PriceText.tsx          # Optimized price display
│   │   ├── Testimonials.tsx       # Customer testimonials
│   │   ├── ThreeGrid.tsx          # Three.js interactive grid
│   │   └── TrustedBy.tsx          # Company logo marquee
│   ├── context/
│   │   └── PricingContext.tsx      # Pricing state management
│   ├── lib/
│   │   └── pricing.ts             # Pricing matrix configuration
│   ├── App.tsx                    # Main application component
│   ├── index.css                  # Global styles and Tailwind config
│   ├── main.tsx                   # Application entry point
│   └── types.ts                   # TypeScript type definitions
├── index.html                     # HTML with SEO metadata
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
├── vite.config.ts                 # Vite configuration
└── README.md                      # This file
```

---

## Design System

### Color Palette
- **Primary Background:** `#172B36` (Oceanic Noir)
- **Accent:** `#FF9932` (Deep Saffron)
- **Secondary:** `#D9E8E2` (Mystic Mint)

### Typography
- **Headers:** JetBrains Mono
- **Body:** Inter

### Design Principles
- Futuristic and premium AI-native aesthetic
- Enterprise SaaS minimalism
- Dark theme with glassmorphism
- Generous whitespace
- Subtle gradients
- Modern typography

---

## Pricing Engine

The pricing system uses a matrix-driven approach:

```typescript
pricingMatrix
  ↓
Currency (INR/USD/EUR)
  ↓
Plan (Starter/Professional/Enterprise)
  ↓
Base Rate × Regional Multiplier × Annual Discount
```

**Annual Discount:** 20% (multiplier: 0.8)

The pricing engine uses React.memo and isolated state architecture to ensure that changing currency or billing only updates price text nodes without re-rendering parent sections.

---

## Performance Optimizations

- **Lazy Loading:** Below-the-fold components load on demand
- **Memoization:** React.memo, useMemo, useCallback for minimal re-renders
- **Optimized Animations:** CSS transitions and keyframes instead of JavaScript
- **Intersection Observer:** Metrics animate only when visible
- **No Layout Shift:** Proper image sizing and container dimensions
- **Minimal Bundle:** Tree-shaking and code splitting

---

## Accessibility Features

- **Keyboard Navigation:** Full keyboard support for all interactive elements
- **ARIA Labels:** Proper ARIA attributes for screen readers
- **Focus Management:** Visible focus rings and logical tab order
- **Color Contrast:** WCAG AA compliant color combinations
- **Semantic HTML:** Proper use of header, main, section, nav, footer elements
- **Accordion Accessibility:** Expand/collapse with keyboard, proper state announcements

---

## SEO Configuration

The application includes comprehensive SEO metadata:

- **Meta Title & Description:** Optimized for search engines
- **Open Graph Tags:** Facebook/LinkedIn sharing
- **Twitter Cards:** Twitter sharing with large images
- **Canonical URL:** Prevents duplicate content issues
- **Structured Data:** Semantic HTML for better indexing
- **Meta Robots:** Index and follow directives

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run TypeScript type checking
- `npm run clean` - Clean build artifacts

---

## License

Copyright © 2026 AetherFlow Corp. All rights reserved.

---

## Author

**Eklavya Chandra Singh**

- GitHub: [@eklavyadev](https://github.com/eklavyadev)
- Twitter: [@EklavyaChandra](https://x.com/EklavyaChandra)
- LinkedIn: [Eklavya Chandra Singh](https://www.linkedin.com/in/eklavyadev/)

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## Support

For support, email support@aetherflow.dev or open an issue in the GitHub repository.
