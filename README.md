# Goalhouse — Football Jersey Store

A responsive React e-commerce assignment concept for football fans. Built with Vite, React, React Router, Context API and CSS animations.

## Features
- Animated football-inspired landing page and responsive product grid.
- 12 player/team shirt concepts with player names and shirt numbers.
- Search and category filtering.
- Size selection, add-to-cart, quantity controls and remove-from-cart.
- Shared cart state through React Context.
- Cart and checkout routes using React Router.
- Controlled checkout form with validation and conditional order confirmation.
- Three selectable demo payment methods (cash on delivery, card, mobile wallet).
- Public API integration with TheSportsDB: English Premier League team directory, fetched using `useEffect` with loading and error states.
- Responsive layouts for mobile, tablet and desktop.

## Run locally
1. Install Node.js (18+ recommended).
2. Extract the project zip and open the folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite (usually `http://localhost:5173`).

## Build
Run `npm run build`. The production build is generated in `dist/`.

## Deployment
Push this folder to a GitHub repository, then import the repository into Vercel or Netlify. Use `npm run build` as the build command and `dist` as the output directory.

## API
The club directory uses the public TheSportsDB v1 endpoint:
`https://www.thesportsdb.com/api/v1/json/3/search_all_teams.php?l=English%20Premier%20League`

## Important academic/demo notes
- Product visuals are original CSS/SVG jersey mockups for the assignment, not official manufacturer product photographs.
- Player/team combinations are presented as fan-shirt concepts; confirm current squad numbers and season licensing before any commercial use.
- Checkout validates delivery details and creates a local demo order reference. It does **not** charge a card, contact a payment processor, save customer information to a database, or create a real shipment. A production store requires a backend, secure database, and a verified payment gateway.
- Club names, player names and marks belong to their respective owners. Goalhouse is an independent student project concept.
