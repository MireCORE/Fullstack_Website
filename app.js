// Vercel Express entrypoint. The existing Express app keeps all API, auth,
// CSRF, upload, health-check, and SPA fallback routes in one place.
import app from "./backend/app.js";

export default app;
