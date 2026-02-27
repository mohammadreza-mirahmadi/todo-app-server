import express from "express";
import cors from "cors";
import morgan from "morgan";

import taskRoutes from "./routes/task.routes.js";
import userRoutes from "./routes/user.routes.js";
import directoryRoutes from "./routes/directory.routes.js";

import errorHandler from "./middlewares/errorHandler.middleware.js";

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json({ limit: "5mb" })); // Body parser (limit for file uploads)
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev")); //Logging HTTP requests (NODE_ENV must change manually in .env file)

// Routes
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);
app.use("/api/directories", directoryRoutes);

// for health ckeck and cron-job (to keep the server alive in hosting services like Render)
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "API is healthy" });
});

// Error handling middleware(Mangement of errors in a centralized way)
app.use(errorHandler);

export default app;
