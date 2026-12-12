// Requirement : INV-05 "The registration parser never throws, whatever it is given."
// Property    : any string input => parseRegistration returns without throwing.
// Proves      : the listed hostile inputs and 500 generated inputs did not make it throw.
// Does NOT prove: that no input can make it throw, or that the returned values are valid.
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseRegistration } = require('../app/parse');

test('INV-05: parser never throws on hostile input', () => {
  const inputs = ['', 'not json', '{', 'null', '[]', '42', '{}', '{"course":5}', '{"course":null}'];
  for (const raw of inputs) {
    assert.doesNotThrow(() => parseRegistration(raw), `threw on: ${raw}`);
  }
});

test('INV-05: parser never throws on 500 generated inputs', () => {
  const chars = '{}[]":,abc123 nulltrue\\';
  let seed = 5981; // fixed seed so a failure can be reproduced
  const next = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
  for (let i = 0; i < 500; i++) {
    let raw = '';
    const length = next(30);
    for (let j = 0; j < length; j++) raw += chars[next(chars.length)];
    assert.doesNotThrow(() => parseRegistration(raw), `threw on: ${raw}`);
  }
});
