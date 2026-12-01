## Backend: local setup
1. `cd backend`
2. `npm install`
3. `npm run dev`
4. Check: http://localhost:3000/api/health should return {"status":"ok"}

## Environment variables
Copy `.env.example` to `.env` and fill in the values.
Never commit `.env`.

## Database: local setup
1. Install PostgreSQL (17 or newer).
2. Create user `messenger_user` and database `messenger_for_fam`.
3. Set `DATABASE_URL` in `.env` (see `.env.example`).
4. Check: http://localhost:3000/api/health/db should return {"status":"ok", ...}

## users
| Column | Purpose |
| --- | --- |
| id | UUID, primary key |
| username / email | Unique, case-insensitive |
| password_hash | Hashed only, never plain text |
| role | superadmin, admin, or user (DB check constraint) |
| is_active | false = disabled account |
| must_change_password | true after Admin sets temporary password |

Rule: only one superadmin (partial unique index).

## Migrations
- Create: `npm run migrate -- create <name>`
- Apply: `npm run migrate -- up`
- Rollback last: `npm run migrate -- down`