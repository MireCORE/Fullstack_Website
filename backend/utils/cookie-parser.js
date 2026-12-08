export const SESSION_COOKIE = 'pft_session';
export const CSRF_COOKIE = 'pft_csrf';

export const readCookie = (req, name) => {
  const rawCookie = req.headers.cookie;
  if (typeof rawCookie !== 'string') return null;

  for (const part of rawCookie.split(';')) {
    const separator = part.indexOf('=');
    if (separator < 0) continue;
    const key = part.slice(0, separator).trim();
    if (key !== name) continue;
    const value = part.slice(separator + 1).trim();
    try {
      return decodeURIComponent(value);
    } catch {
      return null;
    }
  }

  return null;
};
