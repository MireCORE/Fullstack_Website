import { Router } from 'express';
import protect from '../middleware/auth.middleware.js';
import requireCsrf from '../middleware/csrf.middleware.js';
import upload, { validateImageSignature } from '../middleware/upload.middleware.js';
import { uploadProfilePicture } from '../controllers/upload.controller.js';

const router = Router();
router.post(
  '/profile-picture',
  protect,
  requireCsrf,
  upload.single('profilePicture'),
  validateImageSignature,
  uploadProfilePicture
);

export default router;
