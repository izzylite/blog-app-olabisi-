# Design System

## Overview

Complete design system specification for the blog website, inspired by bunmiadebiyi.com.

## Color Palette

### Primary Colors
```css
--primary: #570021;        /* Deep burgundy - main brand color */
--primary-light: #7a0030;  /* Lighter burgundy for hovers */
--primary-dark: #3d0017;   /* Darker burgundy */
```

### Background Colors
```css
--background: #f5f2f2;     /* Cream background */
--surface: #ffffff;        /* White cards/surfaces */
```

### Accent Colors
```css
--accent: #ff6666;         /* Coral accent for CTAs */
--accent-hover: #ff4d4d;   /* Darker coral on hover */
```

### Text Colors
```css
--text-primary: #1a1a1a;   /* Almost black for body text */
--text-secondary: #666666; /* Gray for secondary text */
--text-muted: #999999;     /* Lighter gray for meta info */
```

### Utility Colors
```css
--border: #e5e5e5;         /* Light gray borders */
--success: #10b981;        /* Green for success states */
--error: #ef4444;          /* Red for errors */
--warning: #f59e0b;        /* Orange for warnings */
```

## Typography

### Font Families

```css
/* Primary Font (Body): Similar to Haskoy */
font-family: 'Inter', 'Helvetica Neue', sans-serif;

/* Heading Font: Similar to Plus Jakarta */
font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
```

### Font Sizes

```css
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */
--text-5xl: 3rem;      /* 48px */
--text-6xl: 3.75rem;   /* 60px */
```

### Font Weights

```css
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
--font-extrabold: 800;
```

### Line Heights

```css
--leading-none: 1;
--leading-tight: 1.25;
--leading-snug: 1.375;
--leading-normal: 1.5;
--leading-relaxed: 1.625;
--leading-loose: 2;
```

## Spacing System

Based on 4px increments:

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
```

## Border Radius

```css
--radius-sm: 0.25rem;  /* 4px */
--radius-md: 0.5rem;   /* 8px */
--radius-lg: 1rem;     /* 16px */
--radius-xl: 1.5rem;   /* 24px */
--radius-full: 9999px; /* Fully rounded */
```

## Shadows

```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
```

## Breakpoints

```css
/* Mobile First Approach */
--screen-sm: 640px;   /* Small devices */
--screen-md: 768px;   /* Medium devices (tablets) */
--screen-lg: 1024px;  /* Large devices (laptops) */
--screen-xl: 1280px;  /* Extra large devices (desktops) */
--screen-2xl: 1536px; /* 2X large devices (large desktops) */
```

## Tailwind Configuration

Add to `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#570021',
          light: '#7a0030',
          dark: '#3d0017',
        },
        background: '#f5f2f2',
        accent: {
          DEFAULT: '#ff6666',
          hover: '#ff4d4d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

## Component Patterns

### Card Elevation Levels
- **Level 0**: Flat (no shadow)
- **Level 1**: `shadow-sm` - Subtle depth
- **Level 2**: `shadow-md` - Standard elevation
- **Level 3**: `shadow-lg` - Prominent elevation
- **Level 4**: `shadow-xl` - Maximum elevation

### Button Variants
- **Primary**: Burgundy background, white text
- **Secondary**: White background, burgundy border and text
- **Outline**: Transparent background, burgundy border
- **Ghost**: Transparent background, burgundy text, no border
- **Danger**: Red background for destructive actions

### Button Sizes
- **sm**: Small (px-3 py-1.5, text-sm)
- **md**: Medium (px-4 py-2, text-base) - Default
- **lg**: Large (px-6 py-3, text-lg)

## Accessibility

### Color Contrast
- All text must meet WCAG AA standards (4.5:1 for normal text, 3:1 for large text)
- Primary burgundy (#570021) on white meets AA standard
- Accent coral (#ff6666) should only be used for non-text elements or with sufficient background

### Focus States
- All interactive elements must have visible focus indicators
- Use `focus:ring-2 focus:ring-primary focus:ring-offset-2`

### Touch Targets
- Minimum 44x44px for all interactive elements on mobile
