// verify.js — pure functions, no dependencies.
// Uses the Web Crypto API, available in every modern browser and in Node 20+.

/**
 * Thunderpick's published formula concatenates the hex salt string and the
 * decimal random string, then hashes the result once with SHA-256.
 * See https://thunderpick.io/content/provably-fair
 */
export function concatSaltRandom(salt, random) {
  return String(salt).trim() + String(random).trim();
}

/** The random is the winning number of the round: an integer from 0 to 31. */
export function isValidRandom(value) {
  const v = String(value).trim();
  if (!/^[0-9]+$/.test(v)) { return false; }
  const n = parseInt(v, 10);
  return n >= 0 && n <= 31;
}

/** SHA-256 of the UTF-8 bytes of `input`, lowercase hex. */
export async function sha256Hex(input) {
  const bytes = new TextEncoder().encode(String(input));
  const buf = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  const view = new Uint8Array(buf);
  let out = '';
  for (let i = 0; i < view.length; i++) {
    out += view[i].toString(16).padStart(2, '0');
  }
  return out;
}

/** Hex hashes compare case-insensitively and ignore surrounding whitespace. */
export function hashEquals(a, b) {
  return String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
}
