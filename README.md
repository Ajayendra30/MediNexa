# MediNexa — Connecting You to Better Healthcare.

Full-stack healthcare, diagnostics, and pharmacy web application built with **React, Vite, Tailwind CSS, Express.js, and Neon Serverless PostgreSQL** for patients, lab executives, and administrators in **Patna, Bihar**.

**Live Deployment:** https://medinexa-two.vercel.app

## Features

- **Online Pharmacy** — Browse medicines, upload prescriptions, manage cart, and place orders with Razorpay payment integration.
- **Diagnostic Lab Tests & Home Collection** — Book individual lab tests or preventive wellness packages with home sample collection across Patna, Bihar (`800xxx` / `801xxx`).
- **Doctor Consultations, Physiotherapy & Daycare Surgeries** — Book specialist appointments, home physiotherapy sessions, and surgical packages.
- **Patient Dashboard (`/patient-dashboard`)** — Overview, bookings & order history, downloadable PDF lab reports and invoices, prescription uploads, and saved Bihar delivery addresses.
- **Lab Executive Dashboard (`/lab-dashboard`)** — Manage home sample collections, update test progress, and publish verified digital lab reports.
- **Admin Dashboard (`/admin-dashboard`)** — Manage users, medicines, diagnostic tests, doctors, packages, bookings, orders, prescriptions, support tickets, and analytics.

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router, Lucide Icons, Recharts
- **Backend:** Express.js 5, Node.js (`>=22.13.0`), Vercel Serverless (`api/index.js`)
- **Database:** Neon Serverless PostgreSQL (`@neondatabase/serverless`) + local SQLite (`node:sqlite`) fallback
- **Storage & Payments:** Vercel Blob (`@vercel/blob`), Razorpay (`razorpay`)

## Local Development

```bash
npm install
cp .env.example .env
npm run dev       # Frontend (Vite)
npm run server    # Backend API (Express)
npm test          # Run Node test suite (99 tests)
npm run build     # Production build
```

## Demo Access

- **Patient Login:** Enter mobile `9527272727` and verification code `123456`
- **Staff Portals:** `/admin-login` and `/lab-login` (role-isolated OTP authentication)

