# codeywang | 米饭好好吃

Personal website for codeywang (米饭好好吃), built with React + TypeScript + Vite + Tailwind CSS v4.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui primitives, magicui design components
- **Package Manager**: pnpm

## Sections

| Section | Description |
|---------|------------|
| **Hero** | 3D card with orbiting circles and morphing text |
| **Influencer** | Dual-direction marquee showing social media stats |
| **Code** | Icon cloud + skill bars (Golang, Java, TypeScript, etc.) |
| **Statistics** | SVG radar charts for languages and devops tools |
| **Experience** | Work experience at 滴滴出行 |
| **Books** | Book collection with covers and Douban links |
| **Music** | Music portfolio linking to NetEase Music |

## Getting Started

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build
```

## Project Structure

```
frontend/
├── public/
│   └── images/          # Static assets (avatars, book covers, logos)
├── src/
│   ├── components/
│   │   ├── books/       # Book list
│   │   ├── experience/  # Experience cards
│   │   ├── hero/        # Hero section with 3D card
│   │   ├── layout/      # Navbar, Footer, Section
│   │   ├── portfolio/   # Portfolio grid
│   │   ├── skills/      # Skill bars
│   │   ├── social/      # Social media cards
│   │   ├── statistics/  # Radar charts
│   │   └── ui/          # Reusable UI primitives
│   ├── data/            # JSON data files
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility functions
│   └── types/           # TypeScript type definitions
└── index.html
```
