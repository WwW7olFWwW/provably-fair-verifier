# Provably Fair Verifier

Zero-dependency, browser-only SHA-256 checks for provably fair casino rounds.
No build step, no network calls, no analytics. Seeds never leave your device.

Hosted version: <https://247bitwin.com/tools/provably-fair/>

## Why this exists

Most "provably fair" explanations stop at *"the hash matches, so it is fair"*.
That is only half the story. This repo ships a tiny verifier **and** documents the
limit of what a hash commitment can prove — the part that usually gets skipped.

## Supported checks

### 1. Thunderpick: `SHA256(Salt + Random) = Hash`

Thunderpick publishes a salt and the winning number of the round (`0`–`31`).
Verification is a single hash of the salt string concatenated with the decimal
random string:

```js
import { concatSaltRandom, sha256Hex } from './verify.js';

const salt = 'FF9BD7172022CCD8EF99BFF3561E4EAC3256D9937ADD5FE6334EBA3CBE1D45';
const random = '12';
console.log(await sha256Hex(concatSaltRandom(salt, random)));
// 599f9a7f99735ec240b228ea117d4aa057bd225940570447a2ecbd206795d6cf
```

The vector above is the official example from
<https://thunderpick.io/content/provably-fair> and is asserted in the test suite.

### 2. Generic seed commitment

Many casinos publish `SHA256(server_seed)` before a round and reveal the seed
afterwards. Paste both into the page (or call `sha256Hex` yourself) to check the
commitment.

## What a hash commitment proves

- ✅ The pair you were given is the pair that was committed to **before** bets were placed.
  Swapping it afterwards requires a SHA-256 collision.
- ❌ It does **not** prove the operator could not pick a favourable input **before**
  publishing the hash. For a 32-value random space, a malicious operator could grind
  salts until the outcome looks best, then publish that hash.
- ❌ It says nothing about the house edge. A fair draw can still be a losing game.

Closing the second gap requires an extra commitment (e.g. publishing `SHA256(salt)`
first, a hash chain, or an on-chain randomness source). Whether a casino does that
is a separate question from whether it publishes a verification formula.

## Usage

```bash
# no dependencies, no build
npm test          # node --test (Node 20+)
python3 -m http.server 8000   # then open http://localhost:8000
```

`index.html` is a single page that imports `verify.js` as an ES module.
`verify.js` is pure: `concatSaltRandom`, `isValidRandom`, `sha256Hex`, `hashEquals`.
It uses the Web Crypto API, which is available in browsers and Node 20+.

## Tests

```bash
npm test
```

Four assertions: the official Thunderpick vector, random range validation,
case-insensitive hash comparison, and the SHA-256 test vectors for `"abc"` and `""`.

## License

MIT — see [LICENSE](LICENSE).

Not affiliated with any casino. For educational verification only.
