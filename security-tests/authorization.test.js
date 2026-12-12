// Requirement : SR-AUTHZ-02 "A student can read only their own financial ledger."
// Property    : logged in as S1001, GET S1002's ledger => HTTP 403 and no ledger fields.
// Proves      : under this test, one cross-student read is refused for one pair of seeded accounts.
// Does NOT prove: that advisors, admins, other routes or other account pairs enforce ownership.
const test = require('node:test');
const assert = require('node:assert/strict');
const { start, stop, login, get } = require('./helpers');

test.before(start);
test.after(stop);

test('SR-AUTHZ-02: a student cannot read another student\'s ledger', async () => {
  const token = await login('S1001', '4417');
  const res = await get('/api/students/S1002/ledger', token);
  assert.equal(res.status, 403);
  const body = await res.json();
  assert.equal(body.balance, undefined, 'another student\'s balance was returned');
});

test('SR-AUTHZ-02: a student can still read their own ledger', async () => {
  const token = await login('S1001', '4417');
  const res = await get('/api/students/S1001/ledger', token);
  assert.equal(res.status, 200);
});
