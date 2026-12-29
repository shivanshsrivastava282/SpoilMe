# SpoilMe

**SpoilMe** is a full-stack crowdfunding platform for creators. Creators can sign in with GitHub, set up a personalized page, connect their own Razorpay credentials, and receive direct financial support from their fans and followers.

🔗 **Live Demo:** https://spoilme-og.vercel.app

---

## Features

- **Creator Profiles & Dashboard:** Creators can customize their profile details and link their own Razorpay Key ID and Key Secret to receive payments directly.
- **End-to-End Razorpay Integration:** Supports dynamic order creation, the Razorpay Checkout.js payment modal, and server-side payment signature verification via Next.js Route Handlers.
- **GitHub OAuth Authentication:** Secure sign-in and session management powered by NextAuth.js.
- **Interactive WebGL Background:** Dynamic animated net background built with Vanta.js and Three.js.
- **Server Actions & Route Handlers:** Clean separation of database mutations (`actions/useraction.js`) and API endpoints (`app/api/auth/[...nextauth]/route.js`, `app/api/razorpay/route.js`).
- **Real-Time Feedback:** Instant toast notifications for profile updates, payment states, and errors using React Toastify.
- **Modern Styling & Typography:** Styled with Tailwind CSS v4 (`@tailwindcss/turbopack`) and Geist / Geist Mono fonts loaded via `next/font/google`.

---

## Tech Stack

### Frontend
- **Next.js `16.5.3`** (App Router, Turbopack, Server & Client Components)
- **React `19.3.1` & React DOM `19.3.1`** (with React Compiler via `babel-plugin-react-compiler 1.0.0`)
- **JavaScript (JSX)**
- **Tailwind CSS `4.3.3`** (`@tailwindcss/turbopack 4.3.3`)
- **Vanta.js `0.5.24` + Three.js `0.134.0`** (WebGL animated net background)
- **React Toastify `11.2.0`** (toast notifications)
- **Google Fonts** (`Geist` & `Geist Mono` via `next/font/google`)

### Backend & APIs
- **Next.js Server Actions** (`actions/useraction.js`)
- **Next.js Route Handlers** (`app/api/auth/[...nextauth]/route.js`, `app/api/razorpay/route.js`)
- **NextAuth.js `4.24.15`** (GitHub OAuth authentication)
- **Razorpay `2.9.9` + Razorpay Checkout.js** (order creation, checkout popup, signature verification)

### Database
- **MongoDB** (local instance for development / MongoDB Atlas for production)
- **Mongoose `9.13.7`** (`User` and `Payment` schemas & models)

### Tooling & Deployment
- **ESLint `^10` + `eslint-config-next 16.5.3`**
- **Git & GitHub**
- **Vercel**

---
