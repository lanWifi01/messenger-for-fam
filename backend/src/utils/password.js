import argon2 from "argon2";

// Hashing Config
const HASH_OPTIONS = {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
};

// Async Hash Password Function
export async function hashPassword(password) {
  return argon2.hash(password, HASH_OPTIONS);
}

// Async Verify Password Function
export async function verifyPassword(passwordHash, password) {
  return argon2.verify(passwordHash, password);
}
