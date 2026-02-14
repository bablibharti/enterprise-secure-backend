import express from "express";
import cors from "cors";
import morgan from "morgan";
import { apiLimiter } from "./middleware/rateLimiter.js";
import logger from "./utils/logger.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { metricsEndpoint } from "./utils/metrics.js";
import authRoutes from "./routes/auth.routes.js";
import helmet from "helmet";
import { errorHandler } from "./middleware/errorHandler.js";
import userRoutes from "./routes/user.Routes.js";
import securityRoutes from "./routes/security.routes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(helmet());

app.use(requestLogger);
app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    uptime: process.uptime(),
    timestamp: new Date()
  });
});


app.use("/api/users", userRoutes);
app.use("/api/security", securityRoutes);


app.get("/metrics", metricsEndpoint);

app.use("/api", apiLimiter);
// Test route
app.get("/", (req, res) => {
  res.json({ message: "Backend is running 🚀" });
});

app.use("/api/auth", authRoutes);

app.use(errorHandler);

export default app;
