import "dotenv/config";
import express from "express";
import cors from "cors";
import pool from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const PORT = process.env.PORT || 8000;

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await pool.query("SELECT 1");
    console.log("Connected to PostgreSQL");
  } catch (err) {
    console.error("Could not connect to PostgreSQL:", err.message);
    process.exit(1);
  }

  app.listen(PORT, (err) => {
    if (err) {
      console.error("Failed to start server:", err.message);
      process.exit(1);
    }
    console.log(`Server running on port ${PORT}`);
  });
}

start();
