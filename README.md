# EventHive

A full-stack event app. Hosts create and manage events, and users browse, search and filter them by genre. React on the front, an Express and PostgreSQL API behind it.

**Live demo:** https://penguin-drab-iota.vercel.app

## What it does

- **Browse events:** paginated listing, search by name, filter by genre, and a page for each event.
- **Host dashboard:** hosts create and delete their events and see stats for them.
- **Accounts:** email and password sign-up. Passwords are hashed with bcrypt, and the session is a JWT in an httpOnly cookie.
- **Roles:** protected routes check the role (`user` or `host`) in middleware before they run.
- **Booking API:** `POST /event/booking` checks the seats left and records the booking inside one database transaction, so a booking can't go through half-written. The booking screen isn't built yet.
- **Checked inputs:** request bodies, query strings and environment variables are all validated with Zod. The server refuses to start if its config is wrong.

## Stack

| Layer | Tech |
|---|---|
| Frontend | React, TypeScript, Vite, TanStack Router, Zustand, Tailwind CSS v4, shadcn/ui |
| Backend | Express 5, TypeScript, Bun |
| Database | PostgreSQL with Drizzle ORM (users, events, bookings, payments) |
| Deploy | Vercel (frontend), Render (API) |

## Run it locally

```bash
bun install
# server/.env: DATABASE_URL, JWT_SECRET (32+ chars)
# client/.env: VITE_SERVER_URL=http://localhost:3000
cd server && bun run push && cd ..   # create the tables
bun run web:dev                       # client and server together
```

## Layout

```text
client/   React app (routes in src/routes, API hooks in src/hooks/api)
server/   Express API (routes/, db/schema.ts, middlewares/auth.ts)
docs/     requirements, design notes and progress log
```

## Next

The booking screen, and a row lock on the seat check so two people can't book the last seat at the same moment.
