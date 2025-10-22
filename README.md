# Apple Store Clone

This project is a clone of the Apple UK Store website built with Next.js, TypeScript, and Tailwind CSS. It features product pages, shopping cart functionality, search capabilities, and responsive design.

URL [https://aapl-website.netlify.app/]

## Features

- **Responsive Design**: Works on mobile, tablet, and desktop devices
- **Product Pages**: Detailed product information with images, specifications, and options
- **Shopping Cart**: Add products to cart, update quantities, and checkout
- **Search Functionality**: Search for products across the store
- **Category Pages**: Browse products by category
- **Mobile Menu**: Hamburger menu for mobile navigation

## Requirements

- Node.js 20.0.0 or higher (as specified in Next.js requirements)

## Getting Started

First, make sure you're using the correct Node.js version. If you have nvm installed, you can run:

```bash
nvm use
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Technologies Used

- **Next.js**: React framework for server-rendered applications
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Shadcn UI**: UI component library
- **Lucide Icons**: Icon library

## Project Structure

- `src/app`: Next.js app router pages
- `src/components`: Reusable UI components
- `src/context`: React context providers (e.g., CartContext)
- `src/data`: Data files for products and categories
- `src/lib`: Utility functions

## Deploying to Netlify

This project is configured for easy deployment to Netlify. Follow these steps to deploy:

1. Push your code to a GitHub repository
2. Log in to [Netlify](https://www.netlify.com/)
3. Click "New site from Git"
4. Select your GitHub repository
5. Use the following build settings:
   - Build command: `npm run build`
   - Publish directory: `out`
6. Click "Deploy site"

The site will be built and deployed automatically. Netlify will provide you with a URL to access your deployed site.

## Environment Variables

No environment variables are required for basic functionality.

## Troubleshooting Netlify Deployment

If you encounter build issues on Netlify, try the following:

1. Make sure you're using Node.js version 20.0.0 or higher (set in netlify.toml)
2. The site is configured for static export with `output: 'export'` in next.config.js
3. The publish directory is set to `out` in netlify.toml
4. Client-side routing is handled with redirects in netlify.toml

## License

This project is for educational purposes only. All product images and information are property of Apple Inc.
