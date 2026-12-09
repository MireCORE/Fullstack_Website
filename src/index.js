// Vercel detects Express applications from an entry point that imports
// Express and creates the exported application in this file.
import express from "express";
import application from "../backend/app.js";

const app = express();

// Keep all API, security, database and SPA routing logic in backend/app.js.
app.use(application);

export default app;
