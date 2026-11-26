# Campus Events Lite

A small MERN app where students sign up, log in, browse campus events and book or cancel a seat.

**Stack:** MongoDB, Express, React (Vite), Node. Auth uses bcrypt-hashed passwords and JWT tokens.

## Run it

1. Start MongoDB locally (or use an Atlas URL).
2. Backend:
   ```
   cd server
   cp .env.example .env      # then edit JWT_SECRET
   npm install
   npm run seed              # adds sample events
   npm run dev
   ```
3. Frontend (new terminal):
   ```
   cd client
   npm install
   npm run dev
   ```
4. Open http://localhost:5173

## API

| Method | Route | Auth | What it does |
|---|---|---|---|
| POST | /api/signup | – | Create account, returns token |
| POST | /api/login | – | Log in, returns token |
| GET | /api/events | – | List events |
| POST | /api/events/:id/book | ✔ | Book a seat |
| DELETE | /api/events/:id/book | ✔ | Cancel booking |
| GET | /api/my-bookings | ✔ | My booked events |
