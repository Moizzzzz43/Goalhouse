# Project report notes — Goalhouse

**Project title:** Goalhouse — Football Jersey Store  
**Application area:** E-Commerce  
**Technology:** JavaScript, React, Vite, React Router, Context API, CSS  
**Student name / registration number:** Add your own details.

## Brief description
Goalhouse is a responsive football jersey storefront. Users can explore a collection of player-inspired shirts, search by club or player, filter by competition, select a shirt size, add items to a shared cart, adjust quantities and complete a validated demo checkout.

## Main features
- Responsive animated landing page and jersey collection.
- Product search and category filters.
- Player names and shirt numbers shown on product cards.
- Add-to-cart and cart quantity management.
- React Router pages for Home, Cart and Checkout.
- Context API for shared cart state.
- Controlled checkout form and validation.
- Demo payment-method selection and order confirmation.
- TheSportsDB API integration for Premier League team badges, including loading and error states.

## React / JavaScript concepts demonstrated
- JSX and reusable components: Navbar, Footer, Jersey, ProductCard, pages.
- Props: product data passed to product and jersey components.
- useState: filters, search, cart, checkout form, payment selection.
- useEffect: API fetch and scroll-to-top behavior.
- Arrays and objects: product catalogue and cart state.
- map(), filter(), find(), arrow functions, destructuring and spread operator.
- Conditional rendering: loading/error/success, empty cart, payment selection and order confirmation.
- React Router: Home, Cart and Checkout.
- Context API: cart state shared between pages.
- Controlled inputs and event handling.

## API used
TheSportsDB public API — English Premier League team directory:
https://www.thesportsdb.com/api/v1/json/3/search_all_teams.php?l=English%20Premier%20League

## Screenshots
After running the application, capture:
1. Home page hero and navigation.
2. Jersey catalogue with filters.
3. Cart with selected products.
4. Checkout form and payment method choices.
5. Successful demo order screen.

## Limitations
The checkout is a front-end simulation only. No real payment is taken and no order is sent to a backend. Product jersey art is an original mockup, not an official kit photograph. Add your student information and screenshots before exporting this report to PDF.
