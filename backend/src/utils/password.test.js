import test from "node:test";
import assert from "node:assert/strict";

// Import hash and verify password
import { hashPassword, verifyPassword } from "./password.js";

test("should generate an Argon2id password hash", async () => {
  const password = "TestPassword123!";
  const passwordHash = await hashPassword(password);

  assert.equal(typeof passwordHash, "string");
  assert.match(passwordHash, /^\$argon2id\$/);
});

test("should verify the correct password", async () => {
  const password = "TestPassword123!";
  const passwordHash = await hashPassword(password);

  const result = await verifyPassword(passwordHash, password);

  assert.equal(result, true);
});

test("should reject an incorrect password", async () => {
  const password = "TestPassword123!";
  const passwordHash = await hashPassword(password);

  const result = await verifyPassword(passwordHash, "WrongPassword123!");

  assert.equal(result, false);
});

test("should generate different hashes for the same password", async () => {
  const password = "TestPassword123!";

  const firstHash = await hashPassword(password);
  const secondHash = await hashPassword(password);

  assert.notEqual(firstHash, secondHash);
});
