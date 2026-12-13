# Golden Eagle Cinema: Seat Booking

A cinema seat reservation app built with **Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Framer Motion**.

![Seat selection](./Screenshot%202026-08-03%20150026.png)

## Features

**Customer view**
- Pick a movie and showtime
- An interactive seating map with available, selected, occupied, reserved and out-of-order seats
- A checkout step with a booking summary

**Admin view**
- A dashboard to manage the seating
- Change the status of individual seats, e.g. mark one out of order

## How it's built

```
src/app/page.tsx              switches between customer and admin views and booking steps
src/components/MovieSelector  movie and showtime picker
src/components/SeatingMap     seat grid rendering and selection
src/components/Checkout       order summary
src/components/AdminDashboard seat management
src/hooks/useReservation.ts   all booking state in one custom hook
src/lib/mockData.ts           sample movies, showtimes and seat layouts
src/types/                    shared TypeScript types
```

Booking state lives in a single `useReservation` hook, so the views just read from it and call its actions. There's no backend yet, and the data comes from `mockData.ts`.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

## Next steps

A real backend for persistent bookings, a seat-hold timeout to prevent double bookings, and payments.
