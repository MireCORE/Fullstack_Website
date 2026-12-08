import jwt from 'jsonwebtoken';
import { createCsrfToken } from './csrf.js';
import { CSRF_COOKIE, SESSION_COOKIE } from './cookie-parser.js';

export { CSRF_COOKIE, SESSION_COOKIE, readCookie } from './cookie-parser.js';

const cookieBaseOptions = () => ({
  path: '/',
  sameSite: 'strict',
  // Override only for a local HTTP production smoke test; keep the default secure in production.
  secure: process.env.AUTH_COOKIE_SECURE === 'false' ? false : process.env.NODE_ENV === 'production',
});

export const issueSessionCookies = (res, token, { remember = false } = {}) => {
  const decoded = jwt.decode(token);
  if (!decoded || typeof decoded.exp !== 'number') {
    throw new Error('Unable to create a session cookie from the generated token.');
  }

  const expiresAt = new Date(decoded.exp * 1000).toISOString();
  const maxAge = Math.max(0, decoded.exp * 1000 - Date.now());
  const persistenceOptions = remember ? { maxAge } : {};

  res.cookie(SESSION_COOKIE, token, {
    ...cookieBaseOptions(),
    ...persistenceOptions,
    httpOnly: true,
  });
  res.cookie(CSRF_COOKIE, createCsrfToken(), {
    ...cookieBaseOptions(),
    ...persistenceOptions,
    httpOnly: false,
  });

  return { expiresAt, persistent: Boolean(remember) };
};

export const clearSessionCookies = (res) => {
  const base = cookieBaseOptions();
  res.clearCookie(SESSION_COOKIE, { ...base, httpOnly: true });
  res.clearCookie(CSRF_COOKIE, { ...base, httpOnly: false });
};
