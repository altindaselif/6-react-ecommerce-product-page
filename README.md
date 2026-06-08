# E-Commerce Product Page 🛒

A fully interactive e-commerce product page built with **React 19 + Vite**. This project focuses on component-based architecture, lifted state management, CSS Modules and responsive UI patterns.

## 🚀 Overview

The goal was to build a realistic product detail page where users can browse product images, open a fullscreen lightbox gallery, adjust item quantity and manage a shopping cart — all without any external UI libraries.

## 🔗 Links

- **Live Site:** [View Live Demo](https://altindaselif.github.io/6-react-ecommerce-product-page/)
- **Code:** [View GitHub Repository](https://github.com/altindaselif/6-react-ecommerce-product-page)

## 💡 Key Features

- **🖼️ Image Gallery:** Thumbnail navigation with a CSS transform-based slider for smooth transitions between product images.
- **🔍 Lightbox Modal:** A fullscreen overlay gallery triggered on desktop by clicking the main product image, with next/previous navigation and thumbnail selection.
- **🛒 Cart Dropdown:** A live cart panel that reflects quantity changes, displays item totals and supports item removal.
- **📱 Responsive Navigation:** A mobile hamburger menu that slides in as an overlay, locking body scroll while open.
- **♿ Accessibility:** Semantic `<button>` elements with descriptive `aria-label` attributes and `aria-hidden` on decorative SVG icons throughout.

## 🛠️ Technical Implementation

### 1. Lifted State & Prop Drilling

Multiple components need to share and update the same pieces of UI state (active image, cart count, open/closed panels).

- **Solution:** All shared state (`cartItem`, `activeImgId`, `isCartOpen`, `isLightboxOpen`) lives in the root `App` component and is passed down via props. Handler functions (`handleNext`, `handlePrev`) are defined once in `App` and shared between `ImageGallery` and `Lightbox`, keeping the navigation logic in a single place.

### 2. CSS Modules for Scoped Styling

Styling multiple components that share similar element names (buttons, containers, images) risks class name collisions.

- **Solution:** Each component has its own `.module.css` file. CSS Modules locally scope class names at build time, so `.container` in `Header.module.css` and `.container` in `Lightbox.module.css` never interfere with each other. Conditional classes are applied with template literals: `` `${styles.sideImgButton} ${isActive ? styles.active : ""}` ``.

### 3. CSS Transform Image Slider

Rendering all images in the DOM and hiding inactive ones avoids layout shifts and enables a smooth sliding animation.

- **Solution:** All product images are rendered in a flex container (`imgSliderTrack`). The active image is brought into view by calculating a `translateX` offset — `-(activeImgId - 1) * (100 / totalImages)%` — applied as an inline style. The CSS `transition` property handles the animation automatically.

### 4. Body Scroll Lock

Both the lightbox and the mobile navigation overlay need to prevent the background page from scrolling while they are open.

- **Solution:** A `useEffect` hook in each relevant component (`App` for the lightbox, `Header` for the mobile nav) watches its open/closed boolean and sets `document.body.style.overflow` to `"hidden"` or `"auto"` accordingly.

## 📸 Screenshots

- [View Desktop Version](./desktop-screenshot.png)
- [View Tablet Version](./tablet-screenshot.png)
- [View Mobile Version](./mobile-screenshot.png)

## 🧰 Built With

- **React 19**
- **Vite**
- **CSS Modules**
- **JavaScript (ES6+)**
- **SVG (Scalable Vector Graphics)**

## ✍️ Author

- **LinkedIn:** [Elif Altındaş](https://www.linkedin.com/in/elifaltindas/)
- **Frontend Mentor:** [@altindaselif](https://www.frontendmentor.io/profile/altindaselif)
- **GitHub:** [@altindaselif](https://github.com/altindaselif)
