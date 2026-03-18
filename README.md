# 🛒 E-Commerce Dashboard (Frontend Only)

This is a frontend-only E-Commerce dashboard built using React.  
The goal of this project was to simulate a real-world shopping experience with authentication, session handling, product browsing, and cart management — without using any backend.

---

## 🚀 Features

- 🔐 User Authentication (Register & Login)
- ⏱ Session Management (auto expires after 5 minutes)
- 🧾 Protected Dashboard (accessible only after login)
- 📦 Product Listing (fetched from public API)
- 🛒 Cart Management
  - Add to cart
  - Increase / decrease quantity
  - Remove items
- 👤 User Profile (view & edit details)
- 📱 Fully Responsive UI (mobile, tablet, desktop)

---

## 🛠 Tech Stack

- React (Vite)
- React Router DOM
- Tailwind CSS
- LocalStorage (for auth & cart)
- Public API (DummyJSON / FakeStore)

---

## 🔐 Authentication Flow

- User registers → data stored in localStorage
- User logs in → credentials validated
- On successful login:
  - Session is created with expiry time (5 minutes)
  - User is redirected to dashboard
- If session expires → user is logged out automatically

---

## 🧠 Key Concepts Used

- React Hooks (`useState`, `useEffect`, `useMemo`)
- Context API (for global state like auth & cart)
- Protected Routes
- LocalStorage-based session handling
- Conditional rendering

## ⚙️ Installation & Setup

1. Clone the repository

```bash
git clone <your-repo-link>
cd ecommerce-dashboard

-- Install dependencies

npm install

-- Run the project

npm run dev