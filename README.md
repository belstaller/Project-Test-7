# MAP

A modern React application built with TypeScript and Vite.

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling
- **Vercel** - Deployment platform

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm, yarn, or pnpm

### Installation

Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The application will open at [http://localhost:3000](http://localhost:3000)

### Building for Production

Build the application:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

Preview the production build:

```bash
npm run preview
# or
yarn preview
# or
pnpm preview
```

## Available Scripts

- `dev` - Start development server
- `build` - Build for production
- `preview` - Preview production build locally
- `lint` - Run ESLint
- `lint:fix` - Fix ESLint errors
- `format` - Format code with Prettier
- `format:check` - Check code formatting
- `type-check` - Run TypeScript type checking

## Project Structure

```
MAP/
├── src/
│   ├── assets/         # Static assets (images, fonts, etc.)
│   ├── components/     # React components
│   ├── styles/         # CSS styles
│   ├── utils/          # Utility functions
│   ├── App.tsx         # Main App component
│   ├── main.tsx        # Application entry point
│   └── vite-env.d.ts   # Vite type definitions
├── public/             # Public static files
├── index.html          # HTML entry point
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite configuration
├── vercel.json         # Vercel deployment configuration
└── README.md           # Project documentation
```

## Deployment

### Deploy to Vercel

The easiest way to deploy this application is to use [Vercel](https://vercel.com):

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your repository to Vercel
3. Vercel will detect the Vite configuration and deploy automatically

Or use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Code Quality

This project uses:

- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type checking

Run all checks before committing:

```bash
npm run type-check
npm run lint
npm run format:check
```

## License

MIT
