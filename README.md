# Portfolio Generator

A modern, dynamic portfolio template built with React, Vite, and Tailwind CSS. Projects are managed through a single JSON file, making it easy to add and update your portfolio projects.

## Features

- 🎨 **Modern Design** - Clean, responsive layout with beautiful animations
- 📱 **Fully Responsive** - Works seamlessly on all devices
- 🎭 **Animations** - Smooth transitions and hover effects powered by Framer Motion
- 🎯 **Easy to Customize** - Edit one JSON file to add new projects
- 🎨 **Theme Configuration** - Centralized theme system for easy customization
- 🚀 **Fast Performance** - Built with Vite for optimal build times

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Adding Projects

To add a new project, simply edit `src/data/projects.json` and add a new project object:

```json
{
  "id": "unique-project-id",
  "title": "Project Title",
  "shortDescription": "Brief description for cards",
  "description": "Full project description",
  "image": "https://example.com/image.jpg",
  "images": ["https://example.com/image1.jpg", "https://example.com/image2.jpg"],
  "technologies": ["React", "TypeScript", "Tailwind CSS"],
  "category": "Web Application",
  "featured": true,
  "links": {
    "github": "https://github.com/username/repo",
    "live": "https://live-demo.com",
    "demo": "https://demo.com"
  }
}
```

## Project Structure

```
src/
├── data/
│   └── projects.json      # All project data
├── components/
│   ├── ProjectCard.tsx   # Project card component
│   ├── ProjectGrid.tsx   # Grid layout for projects
│   ├── ProjectDetail.tsx # Individual project page
│   ├── Hero.tsx          # Homepage hero section
│   ├── Navbar.tsx        # Navigation component
│   └── ThemeProvider.tsx # Theme context
├── config/
│   └── theme.ts          # Theme configuration
└── types/
    └── project.ts        # TypeScript types
```

## Customization

### Theme

Edit `src/config/theme.ts` to customize colors, typography, spacing, and animations.

### Styling

The project uses Tailwind CSS with custom utilities. Global styles are in `src/index.css`.

## Technologies

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router

## License

MIT

