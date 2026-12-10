# NWU Volleyball Team Website

A full-stack website for the North-West University Volleyball Team. It introduces the team, shows team photos, and lets interested students apply to join through an interactive chat. Applications are stored in a PostgreSQL database and managed through a protected admin API.



## Features

- Responsive, mobile-first design (React + Tailwind CSS)
- Hero, About Us, Our Team photo grid with a clickable lightbox, and a Join section
- Floating chat widget that collects a join application step by step, validates each answer, shows a Confirm/Edit summary, and submits it to the API
- Information mode in the chat (who can join, how to join, practice details, tournaments, contact)
- WhatsApp community button shown after a successful application
- REST API with server-side validation, rate limiting and parameterised SQL queries
- Admin authentication with hashed passwords and JWT, with protected routes for managing applications
- All editable content lives in one config file

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), Tailwind CSS |
| Backend | Node.js, Express 5 |
| Database | PostgreSQL |
| Auth | JWT, bcryptjs |
| Validation | Zod (server), custom validators (client) |
| Security | helmet, CORS, express-rate-limit |

## Project structure

```
NWU Volleyball/
├── client/    React frontend (components, hooks, services, config)
├── server/    Express backend (routes, controllers, services, middleware, db)
└── docs/
```

The backend is layered: route, validation, controller, service, database.

## Getting started

### Prerequisites

Node.js (LTS), PostgreSQL and Git.

### 1. Install

```bash
git clone https://github.com/LINDOKUHLE418/NWU-Volleyball-Team.git
cd NWU-Volleyball-Team
cd server && npm install
cd ../client && npm install
```

### 2. Database

Create a PostgreSQL database and run `server/src/db/schema.sql` against it.

### 3. Environment variables

Copy `server/.env.example` to `server/.env` and fill in the values (database login, `JWT_SECRET`, `CLIENT_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`). Create `client/.env` containing:

```
VITE_API_URL=http://localhost:5000
```

### 4. Create the admin account

```bash
cd server
npm run seed:admin
```

### 5. Run

```bash
# Terminal 1
cd server
npm run dev

# Terminal 2
cd client
npm run dev
```

## API

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/health` | Public |
| POST | `/api/join-requests` | Public (rate-limited) |
| POST | `/api/auth/login` | Public (rate-limited) |
| GET | `/api/auth/me` | Admin |
| GET | `/api/join-requests` | Admin |
| GET | `/api/join-requests/stats` | Admin |
| GET | `/api/join-requests/:id` | Admin |
| PATCH | `/api/join-requests/:id` | Admin |
| DELETE | `/api/join-requests/:id` | Admin |

Admin routes need the header `Authorization: Bearer <token>`.

## Security

- Server-side validation of all input and parameterised SQL queries
- Hashed passwords and JWT authentication
- Rate limiting, helmet headers, restricted CORS, request size limit
- Secrets kept in environment variables, never committed

## Roadmap

- Admin dashboard interface (the API already exists)
- Deployment
- Automated tests and API documentation

## Author

Lindokuhle, final-year IT student at North-West University.