import { Router } from 'express';
import { register, login, getProfile, logout, logoutAll } from '../controllers/auth.controller.js';
import protect from '../middleware/auth.middleware.js';
import requireCsrf from '../middleware/csrf.middleware.js';
import validate from '../middleware/validate.middleware.js';
import { authLimiter, loginLimiter } from '../middleware/rate-limit.middleware.js';
import { registerSchema, loginSchema } from '../schemas/auth.schema.js';

const router = Router();

router.post('/register', authLimiter, validate({ body: registerSchema }), register);
router.post('/login', loginLimiter, validate({ body: loginSchema }), login);
router.post('/logout', requireCsrf, logout);
router.get('/profile', protect, getProfile);
router.post('/logout-all', requireCsrf, protect, logoutAll);

export default router;
