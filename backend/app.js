import express from "express";
import mongoose from "mongoose";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import { existsSync } from "node:fs";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

import connectDB from "./config/db.js";
import { configureCloudinary } from "./config/cloudinary.js";
import swaggerSpec from "./docs/swagger.js";
import authRoutes from "./routes/auth.routes.js";
import transactionRoutes from "./routes/transactions.routes.js";
import categoryRoutes from "./routes/categories.routes.js";
import uploadRoutes from "./routes/upload.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import { apiLimiter } from "./middleware/rate-limit.middleware.js";
import requestLogger from "./middleware/logger.middleware.js";
import notFound from "./middleware/not-found.middleware.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();
const currentDirectory = dirname(fileURLToPath(import.meta.url));
const frontendDistDirectory = resolve(currentDirectory, "../public");
const frontendIndexFile = join(frontendDistDirectory, "index.html");

if (process.env.NODE_ENV === "production") {
  // The app runs behind Vercel/Render hosting proxies in production.
  app.set("trust proxy", 1);
}

const isProduction = process.env.NODE_ENV === "production";

// Strict policy for the app and the API: scripts may only come from this origin.
// (Fonts are self-hosted, so no third-party font/CDN origin is needed.)
const appHelmet = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      fontSrc: ["'self'", "data:"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
      imgSrc: ["'self'", "data:", "blob:", "https://res.cloudinary.com"],
      objectSrc: ["'none'"],
      scriptSrc: ["'self'"],
      // Inline styles are needed by the chart library and toast notifications (styles only, never scripts).
      styleSrc: ["'self'", "'unsafe-inline'"],
      connectSrc: ["'self'"],
      upgradeInsecureRequests: isProduction ? [] : null,
    },
  },
  referrerPolicy: { policy: "strict-origin-when-cross-origin" },
});

// Swagger UI needs inline scripts, so ONLY /docs gets the relaxed policy.
const docsHelmet = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", "data:"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: isProduction ? [] : null,
    },
  },
});

app.use((req, res, next) => (req.path.startsWith("/docs") ? docsHelmet(req, res, next) : appHelmet(req, res, next)));
app.use((_req, res, next) => {
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  next();
});

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false, limit: "100kb" }));
app.use(requestLogger);

// Financial data must never be stored by browsers or shared caches.
app.use("/api", (_req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

app.get("/health", async (_req, res) => {
  try {
    // Vercel Functions start on demand, so connect lazily for health requests.
    await connectDB();
    const databaseConnected = mongoose.connection.readyState === 1;
    return res.status(databaseConnected ? 200 : 503).json({
      status: databaseConnected ? "success" : "error",
      message: databaseConnected
        ? "Personal Finance Tracker server is healthy."
        : "The API server is running, but MongoDB is not connected.",
      database: { status: databaseConnected ? "connected" : "disconnected" },
      timestamp: new Date().toISOString(),
    });
  } catch {
    return res.status(503).json({
      status: "error",
      message: "The API server is running, but MongoDB is not connected.",
      database: { status: "disconnected" },
      timestamp: new Date().toISOString(),
    });
  }
});

// API docs are public information about your attack surface: in production they
// stay off unless ENABLE_API_DOCS=true is set explicitly.
if (!isProduction || process.env.ENABLE_API_DOCS === "true") {
  app.get("/docs.json", (_req, res) => res.json(swaggerSpec));
  app.use(
    "/docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      explorer: true,
      customSiteTitle: "Personal Finance Tracker API Docs",
      swaggerOptions: { persistAuthorization: false },
    }),
  );
}

const ensureApiServices = async (req, _res, next) => {
  // Logout only clears browser cookies; it should still work during a DB outage.
  if (req.method === 'POST' && req.path === '/auth/logout') return next();
  try {
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
      throw new Error("JWT_SECRET must be set and contain at least 32 characters.");
    }
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
};

app.use("/api", apiLimiter, ensureApiServices);
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/categories", categoryRoutes);
app.use(
  "/api/upload",
  (_req, _res, next) => {
    configureCloudinary();
    next();
  },
  uploadRoutes,
);
app.use("/api/admin", adminRoutes);

// In production, Express serves the Vite build from the same origin as the API.
// During development Vite runs separately and proxies /api, /health, and /docs.
if (existsSync(frontendIndexFile)) {
  app.use(express.static(frontendDistDirectory, { index: "index.html" }));

  app.use((req, res, next) => {
    if (
      req.method !== "GET" ||
      req.path === "/health" ||
      req.path.startsWith("/api") ||
      req.path.startsWith("/docs")
    ) {
      return next();
    }

    return res.sendFile(frontendIndexFile);
  });
}

app.use(notFound);
app.use(errorHandler);

export default app;
