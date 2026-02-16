## 1. High-Level Architecture

The system follows a classic **Client-Server** architecture. The React frontend interacts with the Express backend via a RESTful API.

- **Frontend**: Handles routing, state (Zustand), and UI components.
- **Backend**: Handles business logic, authentication (JWT), and database queries (Drizzle).
- **Database**: Stores persistent data like users, events, and bookings.

---

## 2. Core Project Requirements

### Functional Requirements

- **User Module**: Sign up, Login (Email/Google), and Profile management. ☑️
- **Event Module**: Browse events by category, search by title, and view event details (date, venue, price).
- **Booking Module**: Select number of tickets, "reserve" seats (locking mechanism), and confirm booking.
- **Admin Dashboard**: Create, update, and delete events.

### Non-Functional Requirements

- **Type Safety**: End-to-end TypeScript from DB schema to Frontend API calls.
- **Responsive Design**: Mobile-first UI using Tailwind v4.
- **Security**: Password hashing (bcrypt) and secure JWT handling.

---

## 3. Database Schema (Drizzle ORM)

Using **Drizzle** allows you to define your schema in TypeScript. Here are the core tables you'll need:

| Table          | Key Fields                                                                 |
| -------------- | -------------------------------------------------------------------------- |
| **Users**      | `id`, `email`, `password_hash`, `name`, `role` (admin/user)                |
| **Events**     | `id`, `title`, `description`, `price`, `date`, `location`, `total_seats`   |
| **Bookings**   | `id`, `user_id`, `event_id`, `tickets_count`, `status` (pending/confirmed) |
| **Categories** | `id`, `name` (e.g., Movies, Workshops, Concerts)                           |

---

## 4. Implementation Roadmap (Sub-tasks)

### Phase 1: Environment & Backend Foundation

- [ ] **Initialize Backend**: Set up Express with TypeScript.
- [ ] **Database Setup**: Connect PostgreSQL and configure Drizzle Kit for migrations.
- [ ] **Auth System**: Implement Email/Password login with JWT and integrate Google OAuth using `passport` or `google-auth-library`.

### Phase 2: Core API Development

- [ ] **Event CRUD**: Create endpoints to fetch and manage events.
- [ ] **Booking Logic**: Create a `/book` endpoint. _Learning Tip: Research "Database Transactions" in Drizzle to ensure you don't overbook seats._

### Phase 3: Frontend Setup (Tailwind v4 Focus)

- [ ] **Initialize React**: Use Vite + TypeScript.
- [ ] **Tailwind v4 Setup**: Install `@tailwindcss/vite` and use the new CSS-first configuration.
- [ ] **Shadcn Integration**: Add core components (Button, Input, Dialog).

### Phase 4: State & Integration

- [ ] **Zustand Store**: Create an `authStore` to track logged-in users and a `cartStore` for bookings.
- [ ] **API Layer**: Set up an Axios instance with interceptors to attach JWT tokens to requests.

---

## 5. Technology "Pro-Tips" for your Stack

### Tailwind CSS v4

V4 is a major departure from v3. **There is no `tailwind.config.js` by default.**

- **CSS-First**: You define your theme variables directly in your CSS file using the `@theme` block.
- **Performance**: It’s significantly faster because it uses a specialized engine. Use the `@import "tailwindcss";` directive in your main CSS entry point.

### Drizzle ORM

- **Zod Integration**: Use `drizzle-zod` to automatically generate validation schemas from your database tables. This prevents your backend from crashing due to bad user input.
- **Migrations**: Always use `npx drizzle-kit push` for local development and `npx drizzle-kit generate` for production migrations.

### Zustand

- Keep your stores small. Instead of one giant `useStore`, create `useAuthStore.ts` and `useEventStore.ts`. This makes debugging much easier.
