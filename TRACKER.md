# Project Status Tracker

## Infrastructure & Setup

### Backend Foundation

- [x] Set up Express app with TypeScript!
- [x] Configure tsconfig.json
- [x] Set up dev environment (nodemon, ts-node)
- [x] Create basic server structure

### Database Setup

- [x] Install Drizzle ORM and dependencies
- [x] Configure database connection (PostgreSQL)
- [ ] Design database architecture
- [ ] Create schema: Users table
- [ ] Create schema: Events table
- [ ] Create schema: Bookings table
- [ ] Create schema: Categories table
- [ ] Run initial migrations

### Frontend Setup (Tailwind v4)

- [ ] Set up Vite project with TypeScript
- [ ] Configure tsconfig.json for frontend
- [ ] Set up project structure (src/components, src/pages, etc.)
- [ ] Install Tailwind CSS v4 and @tailwindcss/vite
- [ ] Create CSS-first configuration with @theme block
- [ ] Set up main CSS entry point with @import "tailwindcss"
- [ ] Configure dark mode support

### UI Components Library (Shadcn)

- [ ] Install shadcn UI
- [ ] Add Button component
- [ ] Add Input component
- [ ] Add Dialog component
- [ ] Add Card component
- [ ] Add Form component

---

## User Module

### Authentication Backend

- [ ] Implement password hashing (bcrypt)
- [ ] Create JWT token generation/validation
- [ ] Create auth middleware for protected routes
- [ ] POST /auth/signup (user registration)
- [ ] POST /auth/login (email/password login)
- [ ] POST /auth/logout
- [ ] Integrate Google OAuth (passport/google-auth-library)

### User Profile Management

- [ ] GET /profile (user profile)
- [ ] PUT /profile (update profile)
- [ ] Create useAuthStore (user, token, isAuthenticated)
- [ ] Implement store persistence (localStorage)

### User Pages & Components

- [ ] Create page: Login
- [ ] Create page: Sign Up
- [ ] Create page: User Profile
- [ ] Create Navbar/Header with auth state

---

## Event Module

### Event Backend API

- [ ] GET /events (fetch all events with pagination)
- [ ] GET /events/:id (event details)
- [ ] GET /events?category=X (filter by category)
- [ ] GET /categories (fetch all categories)

### Event Frontend

- [ ] Create useEventStore (events, filters, pagination)
- [ ] Set up Axios instance with JWT interceptors
- [ ] Create API service module for events
- [ ] Create EventCard component
- [ ] Create EventGrid component
- [ ] Create page: Home/Browse Events
- [ ] Create page: Event Details
- [ ] Implement search by title functionality
- [ ] Implement category filtering

---

## Admin Dashboard Module

### Admin Event Management

- [ ] POST /events (create event - admin only)
- [ ] PUT /events/:id (update event - admin only)
- [ ] DELETE /events/:id (delete event - admin only)
- [ ] Create Admin-only middleware/routes

### Admin Dashboard Pages

- [ ] Create page: Admin Dashboard
- [ ] Create admin form for event creation
- [ ] Create admin form for event updates
- [ ] Add delete event confirmation UI

---

## Booking Module

### Booking Backend API

- [ ] POST /bookings (create booking with seat locking)
- [ ] Implement database transactions for seat reservation
- [ ] Implement seat availability check
- [ ] Create booking confirmation logic
- [ ] GET /bookings/:id (fetch booking details)
- [ ] GET /bookings/user/:userId (user's bookings)

### Booking Frontend

- [ ] Create useBookingStore (cart items, booking state)
- [ ] Create API service module for bookings
- [ ] Create BookingForm component
- [ ] Create page: Booking Confirmation
- [ ] Implement ticket selection UI
- [ ] Implement seat locking/reservation UI

---

## Integration & Polish

### API Layer Setup

- [ ] Add error handling and retry logic
- [ ] Set up request/response interceptors
- [ ] Implement proper error responses

### Code Quality

- [ ] End-to-end TypeScript validation
- [ ] Drizzle-Zod integration for validation
- [ ] Type safety from DB schema to frontend

---

## Summary

**Total Tasks**: 75  
**Completed**: 0  
**In Progress**: 0  
**Remaining**: 75
