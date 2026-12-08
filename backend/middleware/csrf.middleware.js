import AppError from '../utils/AppError.js';
import { CSRF_COOKIE, readCookie } from '../utils/cookie-parser.js';
import { isValidCsrfToken } from '../utils/csrf.js';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

const requireCsrf = (req, _res, next) => {
  if (SAFE_METHODS.has(req.method)) return next();

  const cookieToken = readCookie(req, CSRF_COOKIE);
  const headerToken = req.get('X-CSRF-Token');

  if (
    !cookieToken ||
    !headerToken ||
    cookieToken !== headerToken ||
    !isValidCsrfToken(cookieToken)
  ) {
    return next(new AppError('Your request could not be verified. Refresh the page and try again.', 403));
  }

  return next();
};

export default requireCsrf;
