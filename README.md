# MyPersonalCA Public

MyPersonalCA Public is a multi-user personal-finance portfolio application. It is an educational tracker, not a bank or source of financial advice. Use fictional data in public demos.

## Security model

Financial documents are always stored and queried with `user_id` from the verified access token. Object routes never accept a user ID from the client. Passwords use bcrypt hashes; short-lived access tokens are kept only in browser memory and refresh tokens use HttpOnly cookies with hashed server-side sessions. The API includes Helmet, origin-restricted CORS, request IDs, rate limiting, safe error responses, validation, and user-scoped MongoDB indexes.

## Local setup

```bash
cp backend/.env.example backend/.env
# Set MONGODB_URI and a long JWT_SECRET
cd backend && npm install && npm run dev
cd ../frontend && npm install && npm run dev
```

API health: `GET /health`; readiness: `GET /ready`; public API base: `/api/v1`.

## Deployment

Set all variables from `backend/.env.example` in Render. Build the frontend, then start `node backend/src/server.js`. Use MongoDB Atlas with a least-privilege user. Set `NODE_ENV=production`, an HTTPS `FRONTEND_URL`, and a long random `JWT_SECRET`.

## Current implementation scope

Implemented: registration, login/logout/refresh, password change, account creation, user-scoped payments, budgets, obligations (including mark-paid recurrence), balance history, dashboard, security headers, rate limits, Docker and CI scaffold.

Before public deployment, complete and test the planned email delivery/password-reset flow, user-specific Telegram settings, report export, demo seeding, legal pages, and the remaining frontend endpoint migration. Do not claim regulatory compliance.
