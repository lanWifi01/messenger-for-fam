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

## Conversations and Messages

### Purpose
Stores conversations between family members. One-on-one chats come first, but the schema is ready for group chats later.

### Tables
- **conversations**: one conversation. `type` is `direct` or `group`.
- **conversation_participants**: who belongs to each conversation.
- **messages**: the messages themselves.

### Constraints and why they exist
| Rule | Why |
|---|---|
| A `direct` conversation must have a `direct_key`; a `group` must not | Lets us prevent duplicate direct chats |
| Unique `direct_key` (partial index) | Only one direct conversation per pair of people |
| Primary key `(conversation_id, user_id)` on participants | A person cannot join the same conversation twice |
| Foreign key `(conversation_id, sender_id)` on messages | Only participants can send messages |
| `body` is not blank and at most 5000 characters | No empty messages, and a sane size limit |

### direct_key
Format: `idA:idB`, where the smaller id comes first (sorted). This produces the same key no matter who starts the conversation. The backend code generates this key, not the database.

### How to run and test
- Apply: `npm run migrate -- up`
- Roll back: `npm run migrate -- down`
- Manual tests performed (list each one and the expected result):
  1. Valid direct conversation, participants, and message: succeeds
  2. Message from a non-participant: fails with `messages_sender_is_participant`
  3. Blank message body: fails with `messages_body_check`
  4. Duplicate `direct_key`: fails with `conversations_direct_key_unique`

## Migrations
- Create: `npm run migrate -- create <name>`
- Apply: `npm run migrate -- up`
- Rollback last: `npm run migrate -- down`