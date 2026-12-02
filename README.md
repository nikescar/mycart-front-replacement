[English](README.md) | [한국어](README.ko.md)

---

# Studio Admin

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=nodedotjs)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

A responsive, production-ready admin dashboard with multiple dashboards, theme customization, and modern UI components.

<img src="https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/main/media/dashboard.png?version=5" alt="Dashboard Screenshot" width="100%">

## Overview

**Studio Admin** is a modern admin dashboard template built with Next.js 16 and shadcn/ui. It provides multiple pre-built dashboards, customizable theme presets, flexible layouts, and comprehensive authentication flows—all while maintaining a clean, minimal, and professional design.

Most admin templates are either cluttered and outdated or too rigid and opinionated. This template takes a different approach: **clean**, **minimal**, **flexible**, and **production-ready**.

## Features

- ✅ **Modern Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui
- ✅ **Multiple Dashboards**: Default, CRM, Finance, Analytics, Productivity, E-commerce, Academy, Logistics, Infrastructure, Crypto, HR, and more
- ✅ **Customizable Themes**: Light/dark modes with multiple color presets (Tangerine, Neo Brutalism, Soft Pop)
- ✅ **Flexible Layouts**: Collapsible sidebar, variable content widths, responsive design
- ✅ **Authentication Screens**: Sign-in, sign-up, password reset, and more
- ✅ **Rich UI Components**: Tables, charts, modals, forms, notifications, and comprehensive shadcn/ui integration
- ✅ **Screen Catalog**: 25+ pre-built screens including File Manager, Chat, Email, Kanban, Calendar, and Invoice
- ✅ **Developer Experience**: TypeScript strict mode, Biome linting, Husky pre-commit hooks
- ✅ **Colocation Architecture**: Feature-based file structure for scalability and maintainability
- ✅ **Mobile-Responsive**: Works seamlessly across all device sizes
- ✅ **Dark Mode Support**: Built-in theme switching with persistent state

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** | Full-stack React framework with App Router |
| **React 19** | UI library with latest features and optimizations |
| **TypeScript** | Strict type safety throughout the codebase |
| **Tailwind CSS v4** | Utility-first CSS framework |
| **shadcn/ui** | Composable component library built on Radix UI |
| **React Hook Form** | Performant form management |
| **Zod** | TypeScript-first schema validation |
| **TanStack Table** | Headless table library for data management |
| **Zustand** | Lightweight state management |
| **Biome** | Fast linter and formatter |
| **Husky** | Git hooks for code quality |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   └── (main)/dashboard/  # Dashboard routes with feature folders
├── components/
│   ├── ui/                # shadcn/ui components
│   └── ...                # Feature-specific components
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities and helpers
├── styles/                # Global styles and presets
└── navigation/            # Sidebar and routing config
```

## Getting Started

### Prerequisites

- **Node.js**: 20+ or 22 LTS recommended
- **npm**: 10+ or similar package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/arhamkhnz/next-shadcn-admin-dashboard.git
   cd next-shadcn-admin-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set environment variables** (if needed)
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your backend API URL
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run Biome linter |
| `npm run format` | Format code with Biome |
| `npm run check` | Full code quality check |
| `npm run check:fix` | Auto-fix code issues |
| `npm test` | Run unit tests with Vitest |
| `npm run test:e2e` | Run E2E tests with Playwright |

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Farhamkhnz%2Fnext-shadcn-admin-dashboard)

Deploy your own instance with a single click.

## Available Screens

### Dashboards
- Default Dashboard
- CRM Dashboard
- Finance Dashboard
- Analytics Dashboard
- Productivity Dashboard
- E-commerce Dashboard
- Academy Dashboard
- Logistics Dashboard
- Infrastructure Dashboard
- Crypto Dashboard
- HR Dashboard

### Pages & Features
- File Manager
- Patient Monitoring
- Products Management
- Chat Interface
- Email Client
- User Profiles
- Users Management
- Roles Management
- Kanban Board
- Tasks Management
- Invoice Management
- Calendar
- Authentication (Sign In, Sign Up, Forgot Password)

### Legacy Variants
- Default Dashboard v1
- CRM Dashboard v1
- Finance Dashboard v1
- Analytics Dashboard v1

## Customization

### Adding a New Dashboard

1. Create a new folder under `src/app/(main)/dashboard/<new-screen>/`
2. Add `page.tsx` and a `_components/` folder
3. Create your dashboard layout and components
4. Add entry to `src/navigation/sidebar/sidebar-items.ts`

### Customizing Themes

Theme presets are located in `src/styles/presets/`. Each preset defines color variables and typography settings. You can:

1. Create a new preset file
2. Define your color tokens
3. Import and use in your components
4. Add to theme switcher

For detailed instructions, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Architecture

This project follows a **colocation-based architecture** where each feature keeps its own pages, components, hooks, and logic inside its route folder. Shared UI components, utilities, and configuration live at the top level.

**Benefits:**
- ✅ Scalable and modular structure
- ✅ Easy to locate and modify features
- ✅ Reduced prop drilling
- ✅ Clear ownership of code

For detailed architecture breakdown, see [Next Colocation Template](https://github.com/arhamkhnz/next-colocation-template).

## Contributing

Contributions are welcome! Whether you're fixing bugs, adding features, or improving documentation:

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/amazing-feature`
3. Commit changes: `git commit -m "feat: add amazing feature"`
4. Push to branch: `git push origin feat/amazing-feature`
5. Open a Pull Request

Please follow the guidelines in [CONTRIBUTING.md](CONTRIBUTING.md) and use conventional commit messages.

## Code Quality

This project maintains high code quality standards using:

- **TypeScript**: Strict mode for type safety
- **Biome**: Fast linting and formatting
- **Husky**: Pre-commit hooks for automatic checks
- **ESLint Rules**: Customized rules for consistency

Format and lint your code:
```bash
npm run format
npm run check:fix
```

## Versioning

This project follows [Semantic Versioning](https://semver.org/):
- **MAJOR**: Breaking changes
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes

Releases are tagged as `v{major}.{minor}.{patch}` on GitHub.

## Roadmap

### Planned Features
- 🗓️ Healthcare Dashboard
- 🍕 POS Dashboard
- 🏨 Restaurant Dashboard
- 🏩 Hotel Dashboard
- 🔐 Role-Based Access Control (RBAC) with multi-tenant support

### Archive Branches
- **Next.js 15**: [`archive/next15`](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/archive/next15)
- **Next.js 14 + Tailwind v3**: [`archive/next14-tailwindv3`](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/archive/next14-tailwindv3)

## Related Variants

Looking for different component libraries?
- [Base UI Version](https://github.com/arhamkhnz/next-shadcn-admin-dashboard-baseui)
- [React Aria Version](https://github.com/arhamkhnz/next-shadcn-admin-dashboard-aria)
- [TanStack Start Version](https://github.com/arhamkhnz/tanstack-shadcn-admin-dashboard)

Looking for individual UI components?
- [Studio Blocks](https://studio-blocks.arhamkhnz.com/)

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

## Support

- 💬 [Open a GitHub Issue](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/issues)
- 📧 Reach out with questions or suggestions
- ⭐ Consider giving this project a star if you find it useful

---

**Built with ❤️ for developers who value clean, modern code.**
