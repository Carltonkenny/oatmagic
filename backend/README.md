# OatMagic Backend

This directory is part of the divided project structure.

Currently, the OatMagic website runs on **Next.js 15 (App Router)**, which integrates both the frontend UI and the backend services in a unified Next.js codebase.

## Current Backend Architecture
The backend logic is co-located in the `frontend` folder under Next.js:
- **Server Actions:** Handled via React Server Actions (e.g., forms processing) located in `frontend/lib/actions`.
- **API Endpoints:** Standard Next.js Route Handlers can be configured under `frontend/app/api/` as needed.
- **Database/Email:** Configured to work with PostgreSQL (for lead capturing) and Resend (for email notifications).

## Future Extensions
This `backend/` directory is reserved for:
- Independent backend microservices (e.g. Node/Express, Go, or Python APIs).
- Standalone database migration scripts or schemas.
- Cron jobs or worker scripts.
