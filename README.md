## Push to GitHub

git add .
git commit -m "update"
git push origin main

# 🎓 Campus Grid — University Venue Booking System

A full-stack university venue booking platform built with React, Express, and Drizzle ORM. Features a stunning "Quantum Vantablack" dark UI with real-time booking management, admin approval workflows, and conflict detection.

## ✨ Features

- **Venue Discovery** — Browse and filter campus venues (labs, seminar halls, auditoriums, event rooms)
- **Smart Booking** — Book venues with time-slot conflict detection
- **Admin Dashboard** — Approve/reject/manage all bookings
- **Authentication** — Secure login & registration with bcrypt password hashing
- **Responsive Design** — Fully responsive with Framer Motion animations

## 🛠 Tech Stack

- **Frontend**: React, Vite, TailwindCSS v4, Framer Motion, TanStack Query
- **Backend**: Express.js, Passport.js (local strategy)
- **Database**: Drizzle ORM (PostgreSQL) with in-memory fallback
- **Validation**: Zod schemas shared between client and server

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🔑 Default Admin Credentials

- **Username**: `registrar_01`
- **Password**: `CampusGrid2026!`

## 📁 Project Structure

```
├── client/          # React frontend
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── pages/       # Route pages
│       ├── hooks/       # Custom React hooks
│       └── data/        # Static venue data
├── server/          # Express backend
│   ├── auth.ts      # Authentication setup
│   ├── routes.ts    # API routes
│   └── storage.ts   # Data access layer
└── shared/          # Shared types & schemas
    └── schema.ts    # Drizzle + Zod schemas
```
