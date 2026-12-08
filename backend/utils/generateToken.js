import jwt from 'jsonwebtoken';

export const JWT_OPTIONS = {
  algorithms: ['HS256'],
  issuer: 'personal-finance-tracker',
  audience: 'personal-finance-tracker-web'
};

// The JWT is delivered only in an HttpOnly cookie; the browser never reads it.
export const generateToken = (user, { remember = false } = {}) => {
  return jwt.sign(
    {
      userId: user._id.toString(),
      tv: user.tokenVersion ?? 0,
      remember: Boolean(remember)
    },
    process.env.JWT_SECRET,
    {
      algorithm: JWT_OPTIONS.algorithms[0],
      issuer: JWT_OPTIONS.issuer,
      audience: JWT_OPTIONS.audience,
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    }
  );
};
