import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidCsrfToken } from '../backend/utils/csrf.js';
import requireCsrf from '../backend/middleware/csrf.middleware.js';
import { readCookie } from '../backend/utils/cookie-parser.js';

process.env.JWT_SECRET = 'test-only-jwt-secret-long-enough-for-hmac-validation';

// Build a valid test token using the same HMAC convention as the app.
import { createHmac, randomBytes } from 'node:crypto';
const createToken = () => {
  const nonce = randomBytes(32).toString('hex');
  const signature = createHmac('sha256', process.env.JWT_SECRET).update(`pft-csrf:${nonce}`).digest('hex');
  return `${nonce}.${signature}`;
};

test('CSRF signature accepts a valid signed token and rejects tampering', () => {
  const token = createToken();
  assert.equal(isValidCsrfToken(token), true);
  const lastCharacter = token.at(-1);
  const tampered = `${token.slice(0, -1)}${lastCharacter === '0' ? '1' : '0'}`;
  assert.equal(isValidCsrfToken(tampered), false);
  assert.equal(isValidCsrfToken(''), false);
  assert.equal(isValidCsrfToken(null), false);
});

test('cookie reader handles multiple cookies and URL-encoded values', () => {
  const req = { headers: { cookie: 'theme=dark; pft_csrf=abc%2Edef; pft_session=header.payload.signature' } };
  assert.equal(readCookie(req, 'pft_csrf'), 'abc.def');
  assert.equal(readCookie(req, 'pft_session'), 'header.payload.signature');
  assert.equal(readCookie(req, 'missing'), null);
});


test('CSRF middleware accepts a signed double-submit token on a write request', () => {
  const token = createToken();
  const req = { method: 'POST', headers: { cookie: `pft_csrf=${token}` }, get: () => token };
  let forwarded;
  requireCsrf(req, {}, (error) => { forwarded = error || null; });
  assert.equal(forwarded, null);
});

test('CSRF middleware rejects missing or mismatched tokens on write requests', () => {
  const req = { method: 'DELETE', headers: { cookie: '' }, get: () => 'forged' };
  let forwarded;
  requireCsrf(req, {}, (error) => { forwarded = error; });
  assert.equal(forwarded?.statusCode, 403);
});

test('CSRF middleware lets safe read requests through without a token', () => {
  const req = { method: 'GET', headers: {}, get: () => undefined };
  let forwarded;
  requireCsrf(req, {}, (error) => { forwarded = error || null; });
  assert.equal(forwarded, null);
});
