# Essential Customer Planning Tool

**Strategic Account Management, Simplified**

A modern B2B Customer Planning Tool built with React, TypeScript, and Tailwind CSS. Empower your sales teams with intelligent insights, streamlined workflows, and data-driven strategies to maximize customer lifetime value and accelerate revenue growth.

## Features

- **Modern Design System**: Clean, professional interface with glassmorphism effects and smooth animations
- **Responsive Layout**: Optimized for desktop and tablet devices
- **Collapsible Sidebar**: Intuitive navigation with smooth transitions
- **Beautiful Landing Page**: Enterprise-grade welcome experience
- **Component Library**: Reusable UI components with consistent styling

## Technology Stack

- **React 18** with TypeScript for type-safe development
- **Vite** for lightning-fast build and development
- **Tailwind CSS** for utility-first styling
- **Lucide React** for beautiful icons
- **Recharts** for data visualization (ready to use)

## Design System

### Color Palette
- **Primary**: Deep blue (#1e40af) - Professional and trustworthy
- **Secondary**: Emerald green (#059669) - Growth and success
- **Accent**: Amber (#f59e0b) - Highlights and CTAs
- **Neutral**: Gray scale for backgrounds and text

### Typography
- Font Family: Inter (professional sans-serif)
- Scale: From 12px to 60px with semantic naming
- Weights: 300 (light) to 800 (extrabold)

### Spacing
- Base unit: 4px
- Scale follows multiples of base unit for consistency
- Generous white space for readability

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The development server will start at `http://localhost:5173/`

## Project Structure

```
src/
├── components/
│   ├── layout/          # Layout components (Sidebar, etc.)
│   └── ui/              # Reusable UI components
├── pages/               # Page components
├── constants/           # Design system and configuration
│   ├── designSystem.ts  # Colors, typography, spacing
│   └── navigation.ts    # Navigation items
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
├── hooks/               # Custom React hooks
├── App.tsx             # Main application component
└── index.css           # Global styles and Tailwind config
```

## Available Navigation

- **Dashboard**: Overview and key metrics
- **My Accounts**: Account management
- **Planning**: Strategic planning tools
- **Analytics**: Data insights and reports
- **Settings**: Application configuration

## Design Philosophy

- Clean, minimalist aesthetic
- Data-forward with clear hierarchy
- High contrast for readability
- Professional enterprise feel
- Smooth transitions and micro-interactions
- Generous white space

## Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  primary: { /* your colors */ },
  secondary: { /* your colors */ },
  accent: { /* your colors */ },
}
```

### Typography
Modify `src/constants/designSystem.ts` for typography settings.

### Components
All component styles use Tailwind's utility classes with custom classes defined in `src/index.css`.

## License

Proprietary - All Rights Reserved
