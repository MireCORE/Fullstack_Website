import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import { JWT_OPTIONS } from '../utils/generateToken.js';
import { readCookie, SESSION_COOKIE } from '../utils/sessionCookies.js';

const protect = async (req, _res, next) => {
  try {
    const token = readCookie(req, SESSION_COOKIE);
    if (!token) {
      return next(new AppError('Authentication required. Please sign in.', 401));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET, JWT_OPTIONS);
    const user = await User.findById(decoded.userId);

    if (!user) return next(new AppError('The user for this session no longer exists.', 401));

    if ((decoded.tv ?? 0) !== (user.tokenVersion ?? 0)) {
      return next(new AppError('Your session is no longer valid. Please sign in again.', 401));
    }

    req.user = user;
    req.authSession = {
      expiresAt: new Date(decoded.exp * 1000).toISOString(),
      persistent: Boolean(decoded.remember)
    };
    return next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new AppError('Your session has expired. Please sign in again.', 401));
    }
    if (error.name === 'JsonWebTokenError' || error.name === 'NotBeforeError') {
      return next(new AppError('Your session is invalid. Please sign in again.', 401));
    }
    return next(error);
  }
};

export default protect;
