# Daraz Clone (React + Tailwind CSS)

A responsive eCommerce product browsing website built with React and Tailwind CSS, fetching data from the FakeStore API. This project demonstrates core frontend skills including component architecture, API integration, routing, and state management.

## 🚀 Live Demo
[Link to Live Netlify Site] (Replace after deployment)

## ✨ Features
- **Product Listing**: Fetch products from API and display in a responsive grid.
- **Product Details**: Individual page for each product with detailed information.
- **Category Filtering**: Filter products by category (Sidebar/Menu).
- **Search**: Real-time or submit-based search functionality.
- **Shopping Cart (Bonus)**: Add/Remove items, adjust quantities, persisted via `localStorage`.
- **Responsive Design**: Optimized for Mobile, Tablet, and Desktop.

## 🛠️ Tech Stack
- **React.js** (Vite)
- **Tailwind CSS** (v4)
- **React Router** (Navigation)
- **React Icons** (UI Enhancement)
- **FakeStoreAPI** (Data Source)

## 📂 Folder Structure
```
src/
├── components/   # Reusable UI components (Header, Footer, ProductCard, Sidebar)
├── context/      # specialized context providers (CartContext)
├── pages/        # Page components (Home, ProductDetail, Cart)
├── services/     # API helper functions
├── App.jsx       # Main layout and routing setup
└── main.jsx      # Entry point
```

## ⚙️ Setup & Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/daraz-clone.git
   ```
2. Navigate to directory:
   ```bash
   cd daraz-clone
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start dev server:
   ```bash
   npm run dev
   ```

## 📸 Screenshots
*(Add screenshots of Home, Product Detail, and Cart here)*

## 📝 Assignment Requirements Checked
- [x] Project Setup (Vite + Tailwind)
- [x] Fetch Data (useEffect + fetch)
- [x] Responsive Grid Layout
- [x] Product Detail View
- [x] Category Filtering & Search
- [x] Icons Usage (React Icons)
- [x] Bonus: Cart using localStorage
