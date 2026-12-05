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
  // 1. Conversations
  pgm.createTable("conversations", {
    id: {
      type: "uuid",
      primaryKey: true,
      default: pgm.func("gen_random_uuid()"),
    },
    type: {
      type: "text",
      notNull: true,
      default: "direct",
      check: "type IN ('direct', 'group')",
    },
    title: { type: "text" }, // para sa group lang, hal. "Buong Pamilya"
    direct_key: { type: "text" }, // para sa 1-on-1 lang, tingnan ang paliwanag
    created_at: {
      type: "timestamptz",
      notNull: true,
      default: pgm.func("now()"),
    },
  });

  // Ang direct ay dapat may direct_key; ang group ay wala
  pgm.addConstraint("conversations", "conversations_direct_key_matches_type", {
    check:
      "(type = 'direct' AND direct_key IS NOT NULL) OR (type = 'group' AND direct_key IS NULL)",
  });

  // Isang direct conversation lang kada pares ng tao
  pgm.createIndex("conversations", "direct_key", {
    name: "conversations_direct_key_unique",
    unique: true,
    where: "direct_key IS NOT NULL",
  });

  // 2. Participants
  pgm.createTable("conversation_participants", {
    conversation_id: {
      type: "uuid",
      notNull: true,
      references: "conversations",
      onDelete: "CASCADE",
    },
    user_id: {
      type: "uuid",
      notNull: true,
      references: "users",
      onDelete: "RESTRICT",
    },
    joined_at: {
      type: "timestamptz",
      notNull: true,
      default: pgm.func("now()"),
    },
  });
  pgm.addConstraint(
    "conversation_participants",
    "conversation_participants_pkey",
    {
      primaryKey: ["conversation_id", "user_id"],
    },
  );
  pgm.createIndex("conversation_participants", "user_id");

  // 3. Messages
  pgm.createTable("messages", {
    id: {
      type: "bigint",
      primaryKey: true,
      sequenceGenerated: { precedence: "ALWAYS" },
    },
    conversation_id: { type: "uuid", notNull: true },
    sender_id: { type: "uuid", notNull: true },
    body: {
      type: "text",
      notNull: true,
      check: "length(btrim(body)) > 0 AND length(body) <= 5000",
    },
    created_at: {
      type: "timestamptz",
      notNull: true,
      default: pgm.func("now()"),
    },
  });

  // Ang sender ay dapat kasali sa conversation (ipinapatupad ng database)
  pgm.addConstraint("messages", "messages_sender_is_participant", {
    foreignKeys: {
      columns: ["conversation_id", "sender_id"],
      references: "conversation_participants(conversation_id, user_id)",
      onDelete: "RESTRICT",
    },
  });

  // Para mabilis ang pagkuha ng pinakabagong messages ng isang conversation
  pgm.createIndex("messages", [
    "conversation_id",
    { name: "created_at", sort: "DESC" },
  ]);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable("messages");
  pgm.dropTable("conversation_participants");
  pgm.dropTable("conversations");
};
