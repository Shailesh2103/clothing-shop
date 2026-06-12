# Wild Fire — Premium Menswear & Liquid Theme Storefront

Welcome to **Wild Fire**, a premium, highly responsive static e-commerce storefront for modern streetwear and luxury menswear. 

This project is built from scratch utilizing standard HTML5, custom vanilla CSS styling, and raw interactive JavaScript. It features a state-of-the-art **Liquid Theme** designed to wow customers with smooth fluid micro-animations, glassmorphic panels, and organic transitions.

---

## 🌟 Key Features

*   **Fluid Liquid Theme**:
    *   **Lava Lamp Background**: HTML canvas/CSS animated floating background blobs with backdrop-filter blurs creating a smooth liquid aesthetic.
    *   **Active Indicator Gooey Filter**: Navbar links and product tab buttons use a custom SVG gooey filter (`feGaussianBlur` + `feColorMatrix`) that merges and stretches indicators like liquid metal as you switch options.
*   **Touch-Friendly Hero Slider**:
    *   Responsive horizontal image slideshow showcasing flagship products with automated transitions, fade-in zoom effects, and navigation dots.
*   **Dynamic Product Filtration**:
    *   Smooth filtration transitions for menswear categories: **Shirt**, **T-Shirt**, **Jeans**, **Formal**, and **Jodi** (traditional matching sets).
*   **Fully Functional Shopping Drawer**:
    *   Interactive slide-out shopping bag. Add items to bag, toggle quantities, view real-time subtotal pricing, and remove items with instant slide animations.
*   **Quick View Modal**:
    *   Responsive overlays that query product specifications (Fit, Fabric, Detailing), size selectors, description details, and pricing.
*   **Interactive Sizing Selector**:
    *   Size pills selector buttons (S, M, L, XL or waist/suit sizing) that highlight on select and link directly to cart item details.
*   **Toast Alert System**:
    *   Instant pop-up toast alerts confirming shopping actions (adding items, updating sizing, newsletter subscriptions).

---

## 📁 File Structure

```
WILD FIRE/
├── index.html         # Core semantic HTML layout and SVG gooey filters
├── style.css          # Glassmorphic tokens, liquid blobs animations, responsive media queries
├── script.js           # Slider logic, active sliding indicators, cart actions, modal trigger
├── README.md          # Project documentation
└── images/            # Graphic assets and e-commerce product listings
    ├── logo.jpg       # Brand logo
    ├── hero_slider_1.png
    ├── hero_slider_2.png
    ├── prod_shirt.png
    ├── prod_tshirt.png
    ├── prod_jeans.png
    ├── prod_formal.png
    └── prod_jodi.png
```

---

## 🚀 How to Run Locally

Since the website uses SVG filters and image assets, it is highly recommended to run it through a local web server (to avoid browser security blocks on local `file://` protocols):

### Option 1: Python HTTP Server (Built-in)
Open a terminal in the project directory and run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

### Option 2: Live Server (VS Code Extension)
Right-click on `index.html` inside VS Code and select **"Open with Live Server"**.
