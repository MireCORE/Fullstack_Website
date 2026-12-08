import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import { generateToken } from '../utils/generateToken.js';
import { clearSessionCookies, issueSessionCookies } from '../utils/sessionCookies.js';

// Unknown email and incorrect password follow the same expensive hash path.
const DUMMY_HASH = bcrypt.hashSync('timing-safe-placeholder-password', 12);

const createAuthenticatedResponse = (res, user, message, statusCode, remember) => {
  const token = generateToken(user, { remember });
  const session = issueSessionCookies(res, token, { remember });
  return res.status(statusCode).json({
    status: 'success',
    message,
    data: { user },
    session
  });
};

export const register = async (req, res) => {
  const { name, email, password, remember } = req.validated.body;
  const existingUser = await User.findOne({ email });
  if (existingUser) throw new AppError('An account with this email already exists.', 409);

  // Role is never accepted from registration input. New accounts always start as user.
  const user = await User.create({ name, email, password });
  return createAuthenticatedResponse(res, user, 'Account created successfully.', 201, remember);
};

export const login = async (req, res) => {
  const { email, password, remember } = req.validated.body;
  const user = await User.findOne({ email }).select('+password');
  const passwordMatches = user
    ? await user.comparePassword(password)
    : await bcrypt.compare(password, DUMMY_HASH).then(() => false);

  if (!user || !passwordMatches) {
    throw new AppError('Invalid email or password.', 401);
  }

  user.password = undefined;
  return createAuthenticatedResponse(res, user, 'Login successful.', 200, remember);
};

export const getProfile = async (req, res) => {
  res.status(200).json({
    status: 'success',
    data: { user: req.user },
    session: req.authSession
  });
};

export const logout = async (_req, res) => {
  clearSessionCookies(res);
  res.status(200).json({ status: 'success', message: 'You have been signed out.' });
};

// Revokes all sessions for this account, then clears the current browser's cookies.
export const logoutAll = async (req, res) => {
  await User.updateOne({ _id: req.user._id }, { $inc: { tokenVersion: 1 } });
  clearSessionCookies(res);
  res.status(200).json({
    status: 'success',
    message: 'You have been signed out of all devices.'
  });
};
