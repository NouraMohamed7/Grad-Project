# MedConnect Supplier Dashboard

React dashboard for medical suppliers on the MedConnect platform. Part of my faculty graduation project.

## What it does

- Supplier login and registration
- Dashboard: stats cards, sales chart, category chart, recent orders
- Analytics page with Recharts charts
- Products: list, create, edit, details, rejection reasons, archive
- Orders: list, order details, status change, cancel
- Custom requests: open requests, offers, orders
- Chat with other users
- Supplier profile page

Promos and Settings are placeholder pages ("coming soon").

## Tech stack

React 19, Vite, React Router, Axios, Bootstrap Icons, Recharts, React-Toastify

## Backend

The app talks to a separate hosted REST API; the base URL is set in `src/apis`.

## Run locally

```bash
git clone https://github.com/NouraMohamed7/medconnect-dashboard.git
cd medconnect-dashboard
npm install
npm run dev
```

`npm run build` makes a production build.
