# AuraTrust — Smart Insurance & Claims Management Portal

A premium **insurance management** web app for both **Customers** and **Admins**, built with a luxury, secure-vault UI. Compare policies, manage claims, track payments, and run operational analytics—all in one dashboard.

<div align="center">
<img width="1911" height="773" alt="Screenshot 2026-05-25 215930" src="https://github.com/user-attachments/assets/9bf74bb1-474d-4cb6-8b11-debb1e56bc79" />


</div>

---

## ✨ Key Highlights

### 🧑‍💼 Customer Portal
- **Dashboard** overview (KPIs & activity)
- **Policy comparison** (buy/compare flow)
- **My Policies** management
- **Pay Premium** (premium payment flow)
- **Claims** tracking & timeline
- **Documents** section
- **Profile** updates

### 🛡️ Admin Operations Dashboard
- **Overview** and operational KPIs
- **User Management** (activate/deactivate users)
- **Policy Management**
- **Claims Management**
- **Payments Ledger**
- **Reports** & analytics

### 💬 Concierge Chat Widget
- Included on the customer experience for quick assistance.

---

## 🧰 Tech Stack
- **React** + **Vite**
- **Tailwind CSS** (UI styling)
- **react-router-dom** (role-based app experience)
- **lucide-react** (icons)
- **recharts** (charts & analytics)

---

## 🔐 Demo Login Credentials
The app uses local mock auth data (stored in your browser).

### Admin Demo
- **Email:** `admin@auratrust.com`
- **Password:** `admin123`

### Customer Demo
- **Email:** `customer@auratrust.com`
- **Password:** `password123`

---

## 🚀 Getting Started

### Prerequisites
- Node.js (LTS recommended)
- npm

### Install
```bash
npm install
```

### Run in Development Mode
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 📁 Project Structure (High Level)
- `src/pages/`
  - `LoginPage.jsx` — authentication UI + demo credentials
  - `AdminApp.jsx` — admin role layout + admin screens
  - `CustomerApp.jsx` — customer role layout + customer screens
- `src/components/`
  - `admin/` — admin modules (overview, policies, claims, reports, etc.)
  - `customer/` — customer modules (dashboard, policies, premium payment, etc.)
  - `common/` — reusable UI components (Sidebar, TopNavbar, Toast, Modals, Table, Cards, etc.)
- `src/context/`
  - `AuthContext.jsx` — mock login/register/session management
  - `AppContext.jsx` — global UI state (e.g., toasts)
- `src/data/`
  - `mockData.js` — initial mock users/data

---

## 🧠 How It Works (Role-Based UI)
After login, the app checks the user role:
- `admin` → renders **AdminApp**
- `customer` → renders **CustomerApp**

---

## 📈 Next Improvements (Optional)
- Replace mock auth with real backend APIs
- Persist payments/claims in a database
- Add deeper audit logs for admin actions
- Improve policy search with smarter matching

---

## 📌 License
Add your preferred license here.

by ADARSH KUMAR
