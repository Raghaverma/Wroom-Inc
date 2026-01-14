# 🚗 Wroom Inc.

A modern, responsive landing page for Wroom Inc. - showcasing automotive services with a sleek, professional design built with Next.js 16 and React 19.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com)
[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js%2016-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev)

## ✨ Features

- **Modern UI/UX**: Clean, professional design with smooth animations powered by Framer Motion
- **Fully Responsive**: Optimized for all devices - mobile, tablet, and desktop
- **Dark Mode Support**: Built-in theme switching with next-themes
- **Component Library**: Extensive UI components built with Radix UI primitives
- **Type-Safe**: Full TypeScript support for robust development
- **Performance Optimized**: Built with Next.js 16 App Router for optimal performance
- **Analytics Ready**: Integrated with Vercel Analytics

## 🎨 Key Sections

- **Hero Section**: Eye-catching introduction with call-to-action
- **Stats Bar**: Showcase key metrics and achievements
- **Services Grid**: Display core automotive services
- **Process Section**: Explain the workflow and methodology
- **Project Gallery**: Portfolio of completed projects
- **Contact Form**: Easy-to-use contact interface with form validation
- **Footer**: Social links and additional information

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, pnpm, or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Raghaverma/Wroom-Inc.git
cd Wroom-Inc
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📦 Tech Stack

### Core
- **Next.js 16.0.10** - React framework with App Router
- **React 19.2.0** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4.1.9** - Utility-first CSS framework

### UI Components
- **Radix UI** - Accessible component primitives
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Shadcn/ui** - Re-usable component system

### Forms & Validation
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **@hookform/resolvers** - Form validation integration

### Additional Libraries
- **next-themes** - Theme management
- **Recharts** - Data visualization
- **Sonner** - Toast notifications
- **date-fns** - Date utilities
- **Embla Carousel** - Carousel component

## 📁 Project Structure

```
Wroom/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── ui/              # Reusable UI components
│   ├── navbar.tsx       # Navigation component
│   ├── hero.tsx         # Hero section
│   ├── stats-bar.tsx    # Statistics display
│   ├── service-grid.tsx # Services showcase
│   ├── process-section.tsx
│   ├── project-gallery.tsx
│   ├── contact-form.tsx
│   └── footer.tsx
├── lib/
│   └── utils.ts         # Utility functions
├── public/              # Static assets
├── styles/              # Additional styles
└── package.json         # Dependencies
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Customization

### Styling
The project uses Tailwind CSS 4 with custom configuration. Modify `app/globals.css` for global styles and theme variables.

### Components
All components are located in the `components/` directory. UI primitives are in `components/ui/` and can be customized as needed.

### Theme
Dark/light mode is managed by `next-themes`. Configure theme settings in `components/theme-provider.tsx`.

## 📝 License

This project is private and proprietary.

## 👤 Author

**Raghav Verma**

- GitHub: [@Raghaverma](https://github.com/Raghaverma)

## 🤝 Contributing

This is a private project. For any suggestions or issues, please contact the repository owner.

## 📧 Contact

For inquiries about Wroom Inc. services, please use the contact form on the website.

---

Built with ❤️ using Next.js and React
