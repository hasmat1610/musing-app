# Musing | Corporate Wellness Portal 🚀

**Empowering Organizations with Mental Wellness Insights.**

Musing provides a powerful platform for organizations to track mental wellness within their workforce, manage employee insights, and leverage data-driven recommendations to foster a healthier corporate environment.

---

## 🗺️ Application Routes

### 🌐 Public & Auth
- `/` — **Landing Page**
- `/login` — **Vendor Login**
- `/signup` — **Vendor Registration**
- `/forgot-password` — **Forgot Password**
- `/reset-password` — **Reset Password**
- `/verify-email` — **Email Verification**

### 📋 Vendor Onboarding
- `/organization-information` — **Company Profile Setup**
- `/subscription` — **Subscription Plan Selection**
- `/payment` — **Payment Processing**

### 📊 Dashboard & Settings
- `/settings` — **User Profile Management**
- `/settings/organization-information` — **Organization Details**
- `/settings/change-password` — **Update Password**

---

## 🚀 Technical Stack

This project is built using a modern JavaScript stack with **Next.js 16** and **React 19**. It follows a clean, idiomatic JavaScript structure optimized for performance and maintainability.

- **Framework**: [Next.js 16](https://nextjs.org) (App Router)
- **State & Forms**: [Formik](https://formik.org) & [Yup](https://github.com/jquense/yup)
- **Styling**: [Bootstrap 5](https://getbootstrap.com) & Custom CSS Modules
- **UI Components**: [react-bootstrap](https://react-bootstrap.github.io), [react-select](https://react-select.com), [react-datepicker](https://react-datepicker.com)
- **Notifications**: [react-toastify](https://fkhadra.github.io/react-toastify/introduction/)
- **API Management**: Centralized `fetch`-based request utility with token-based authentication.

---


## 🛠️ Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (LTS version recommended).

### 2. Installation
Clone the repository and install the dependencies:
```bash
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory and add the following:
```env
NEXT_PUBLIC_API_URL=http://localhost:3002
```

### 4. Running Locally
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

- `src/app/` — All application routes, layouts, and page-specific logic (using App Router).
  - `(auth)/` — Authentication flows (Login, Register, Password Reset).
  - `(dashboard)/` — Core platform features (Settings, Employee Insights, Notifications).
  - `(onboard)/` — Organization setup (Info, Payment, Subscription).
- `src/components/` — Reusable UI components (Layouts, Inputs, Modals, Tables).
- `src/lib/` — Shared logic including API handlers, authentication helpers, and validation schemas.
- `src/assets/` — Shared assets, global styles (SCSS/CSS Modules), and font resources.

---

## 📜 Available Scripts

- `npm run dev` — Starts the development server with Turbopack.
- `npm run build` — Creates an optimized production build.
- `npm run start` — Starts the production server.
- `npm run lint` — Runs ESLint to check for code quality.

---

*Musing is built with wellness in mind, designed to make mental health support accessible to every organization.*

