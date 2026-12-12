// Requirement : SR-INJ-03 "Caller input is never executed as code."
// Property    : GET /api/gpa?expr=6*7 => the response does not contain the computed result 42.
// Proves      : under this test, one arithmetic expression was not evaluated.
// Does NOT prove: that no other input or route can execute code.
const test = require('node:test');
const assert = require('node:assert/strict');
const { start, stop, get } = require('./helpers');

test.before(start);
test.after(stop);

test('SR-INJ-03: expression input is not executed', async () => {
  const res = await get(`/api/gpa?expr=${encodeURIComponent('6*7')}`);
  const body = await res.json();
  assert.notEqual(body.estimate, 42, 'the server evaluated caller input');
});
