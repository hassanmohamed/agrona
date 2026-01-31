# Agrona Website

A modern, responsive static website for Agrona - an award-winning sustainable materials company producing eco-friendly wood panels from agricultural waste.

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS 3.4
- **Components**: Custom Shadcn/UI-style components
- **Routing**: React Router v7

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer, Layout
│   ├── ui/              # Reusable UI components
│   ├── ProductCard.tsx
│   ├── TeamMember.tsx
│   ├── ComparisonTable.tsx
│   ├── StatsCounter.tsx
│   └── LogoCarousel.tsx
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Products.tsx
│   ├── Technology.tsx
│   ├── News.tsx
│   └── Contact.tsx
├── lib/
│   └── utils.ts         # Utility functions
├── App.tsx
├── main.tsx
└── index.css
```

## Features

- ✅ Fully static - no backend required
- ✅ Responsive design (mobile-first)
- ✅ Modern UI with animations
- ✅ SEO optimized
- ✅ Product comparison table
- ✅ Team profiles
- ✅ News/Events section
- ✅ Contact form (frontend only)

## Deployment

This project is ready for deployment to any static hosting:

### Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### Vercel
1. Import your repository
2. Framework preset: Vite
3. Deploy

### GitHub Pages
1. Run `npm run build`
2. Deploy the `dist` folder

## License

© 2024 Agrona. All rights reserved.
