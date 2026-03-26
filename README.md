# Mudeer - Secure Registration

A production-ready React + Vite + Tailwind CSS registration application with a clean, reusable component architecture.

## Project Structure

```
mudeer/
├── src/
│   ├── components/
│   │   ├── AuthBrandingSidebar.jsx    # Branding sidebar component
│   │   ├── Button.jsx                 # Reusable button component
│   │   ├── InputField.jsx             # Reusable input field component
│   │   └── MaterialIcon.jsx           # Material Icons wrapper
│   ├── pages/
│   │   └── Register.jsx               # Registration page
│   ├── layouts/
│   │   └── AuthLayout.jsx             # Authentication layout wrapper
│   ├── App.jsx                        # Main app component
│   ├── main.jsx                       # Entry point
│   └── index.css                      # Global styles
├── index.html                         # HTML entry point
├── vite.config.js                     # Vite configuration
├── tailwind.config.js                 # Tailwind CSS configuration
├── postcss.config.js                  # PostCSS configuration
├── package.json                       # Project dependencies
└── README.md                          # This file
```

## Features

- **Clean Component Architecture**: Reusable components following React best practices
- **Production-Ready**: Tailwind CSS with custom theme configuration
- **Responsive Design**: Mobile-first design approach with breakpoints
- **Form Handling**: Functional component with state management
- **Password Toggle**: Show/hide password feature
- **Material Icons**: Integration with Google Material Symbols
- **Custom Theme**: Dark mode with custom color palette

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Components Overview

### InputField Component
Reusable input field with:
- Label with custom styling
- Material icon support
- Password visibility toggle (optional)
- Focus states and transitions

Props:
- `label`: Field label text
- `id`: HTML id attribute
- `name`: Field name
- `type`: Input type (default: 'text')
- `placeholder`: Placeholder text
- `icon`: Material icon name
- `togglePasswordVisibility`: Boolean to enable password toggle
- `onChange`: Change handler
- `value`: Current value

### Button Component
Versatile button component with:
- Three variants: primary, secondary, tertiary
- Icon support
- Disabled state
- Smooth transitions and hover effects

Props:
- `children`: Button text
- `variant`: Style variant (primary | secondary | tertiary)
- `type`: Button type (button | submit)
- `onClick`: Click handler
- `disabled`: Disabled state
- `icon`: Material icon name
- `className`: Additional CSS classes

### AuthLayout Component
Two-column layout with:
- Branding sidebar (desktop only)
- Form section with responsive padding
- Custom shadow and rounded corners

### AuthBrandingSidebar Component
Marketing section with:
- Logo and branding
- Headline and description
- Feature highlights
- Decorative image with styling

## Customization

### Colors
Edit `tailwind.config.js` to customize the color palette. All colors follow the Material Design 3 spec.

### Typography
Font families are configured in `tailwind.config.js`:
- Headline: Manrope
- Body & Label: Inter

### Responsive Breakpoints
The component uses Tailwind's responsive design:
- Mobile: Base styles
- `lg:` prefix for large screens (1024px+)

## Development

The project uses:
- **Vite**: Fast build tool and dev server
- **React 18**: Latest React with hooks
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing with Autoprefixer

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Dark mode support via OS preference or class toggle

## License

MIT
