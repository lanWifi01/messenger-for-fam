/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createTable('users', {
    id: { type: 'uuid', primaryKey: true, default: pgm.func('gen_random_uuid()') },
    username: { type: 'text', notNull: true },
    email: { type: 'text', notNull: true },
    password_hash: { type: 'text', notNull: true },
    role: {
      type: 'text',
      notNull: true,
      default: 'user',
      check: "role IN ('superadmin', 'admin', 'user')",
    },
    is_active: { type: 'boolean', notNull: true, default: true },
    must_change_password: { type: 'boolean', notNull: true, default: true },
    created_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
    updated_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
  });

  // Username at email: unique, hindi case-sensitive ("Lola" at "lola" ay iisa)
  pgm.sql('CREATE UNIQUE INDEX users_username_unique ON users (lower(username));');
  pgm.sql('CREATE UNIQUE INDEX users_email_unique ON users (lower(email));');

  // Isa lang ang puwedeng Superadmin sa buong sistema
  pgm.sql("CREATE UNIQUE INDEX users_one_superadmin ON users (role) WHERE role = 'superadmin';");
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('users');
};
