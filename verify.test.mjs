import test from 'node:test';
import assert from 'node:assert/strict';
import { concatSaltRandom, isValidRandom, sha256Hex, hashEquals } from './verify.js';

// The official example published on https://thunderpick.io/content/provably-fair
const EXAMPLE = {
  salt: 'FF9BD7172022CCD8EF99BFF3561E4EAC3256D9937ADD5FE6334EBA3CBE1D45',
  random: '12',
  hash: '599f9a7f99735ec240b228ea117d4aa057bd225940570447a2ecbd206795d6cf',
};

test('official Thunderpick example reproduces the published hash', async () => {
  const input = concatSaltRandom(EXAMPLE.salt, EXAMPLE.random);
  assert.equal(input, EXAMPLE.salt + '12');
  assert.equal(await sha256Hex(input), EXAMPLE.hash);
});

test('random only accepts integers 0..31', () => {
  for (const ok of ['0', '31', ' 12 ']) { assert.equal(isValidRandom(ok), true, ok); }
  for (const bad of ['32', '-1', '12a', '', '  ']) { assert.equal(isValidRandom(bad), false, bad); }
});

test('hash comparison ignores case and whitespace', () => {
  assert.equal(hashEquals(' 599F ', '599f'), true);
  assert.equal(hashEquals('599f', '599e'), false);
});

test('sha256 matches known test vectors', async () => {
  assert.equal(await sha256Hex('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  assert.equal(await sha256Hex(''), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
});
