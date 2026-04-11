import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";
import logger from "./src/config/logger.js";
import authROutes from "./src/routes/auth.routes.js";
import { securityMiddleware } from "./src/middleware/security.middleware.js";

const app = express();

/* ---------------- SECURITY ---------------- */

app.use(helmet());

/* ---------------- CORS ---------------- */

app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    credentials: true,
  })
);

/* ---------------- BODY PARSING ---------------- */

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

/* ---------------- COOKIE ---------------- */

app.use(cookieParser());

/* ---------------- MORGAN LOGGER ---------------- */

const morganFormat =
  process.env.NODE_ENV === "production"
    ? "combined"
    : "dev";

app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) =>
        logger.info(message.trim()),
    },
  })
);
app.use(securityMiddleware)

/* ---------------- ROUTES ---------------- */

app.get("/", (req, res) => {
  logger.info("Root endpoint accessed", {
    method: req.method,
    url: req.originalUrl,
  });

  res.status(200).json({
    message: "app is running",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

app.get("/api", (req, res) => {
  res.status(200).json({
    message: "Acquisition API is running",
  });
});

app.use("/api/auth", authROutes);

/* ---------------- 404 HANDLER (ALWAYS LAST ROUTE) ---------------- */

app.use((req, res) => {
  logger.warn("Route not found", {
    method: req.method,
    url: req.originalUrl,
  });

  res.status(404).json({
    message: "Route not found",
  });
});

/* ---------------- GLOBAL ERROR HANDLER (VERY LAST) ---------------- */

app.use((err, req, res, next) => {
  logger.error("Unhandled error", {
    message: err.message,
    stack: err.stack,
    method: req.method,
    url: req.originalUrl,
  });

  res.status(err.status || 500).json({
    message: "Internal Server Error",
  });
});

export default app;