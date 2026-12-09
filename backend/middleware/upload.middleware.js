import multer from 'multer';
import AppError from '../utils/AppError.js';
import { matchesImageSignature } from '../utils/image-signature.js';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
    fields: 5,
    parts: 6
  },
  fileFilter(_req, file, callback) {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      return callback(new AppError('Only JPG, PNG, WEBP or GIF images are allowed.', 400));
    }
    return callback(null, true);
  }
});

// MIME type is supplied by the client and can be forged. Confirm the file's
// actual signature before sending its bytes to the image provider.
export const validateImageSignature = (req, _res, next) => {
  if (!req.file) return next();

  if (!matchesImageSignature(req.file.buffer, req.file.mimetype)) {
    return next(new AppError('The uploaded file is not a valid supported image.', 400));
  }

  return next();
};

export default upload;
