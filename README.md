![Shopping App banner](docs/assets/banner.svg)

![Shopping App screenshot](docs/assets/screenshot.png)

# Shopping App (ShopHub)

A React e-commerce storefront with an editorial design, live search, category filters, sorting, quick view, a working cart and demo authentication — built as a frontend learning project with honest labelling of what is and is not real.

## Features

- Editorial storefront design (cream/ink/burnt-orange/deep-green, self-hosted Fraunces + Inter fonts)
- Hero with product collage, category pills, live search and price/name sorting
- Product cards with hover states and a quick-view modal
- Working cart with quantity controls in a slide-in drawer, persisted to local storage
- Toast feedback for cart actions
- Login and sign-up with React Hook Form validation and Context-based auth state, persisted locally
- Checkout page with order summary, honestly labelled as a demo: "Total due today: $0.00" with the payment button disabled — no real payments are taken
- Custom 404 page and footer
- Product photos served locally from `public/products/`

## Tech stack

- React
- Vite
- React Router
- React Hook Form
- React Context API
- CSS

## Getting started

```bash
git clone https://github.com/Vexora-Tech/Shopping-app.git
cd Shopping-app
npm install
npm run dev
```

## Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Build for production
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Project status

This is a demo storefront: the catalogue is 8 static products, authentication is stored in browser local storage (do not use a real password), and checkout does not process payments.

## Future improvements

- Backend product and user APIs
- Real checkout and payment integration
- Product detail pages and reviews
- Tests and a live demo

## Author

Built by [Vansh Kumar](https://github.com/Vexora-Tech).
