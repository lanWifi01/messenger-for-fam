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