import "dotenv/config";
import express from "express";
import pool from "./models/config/db.js";
import cors from "cors";
import Card from "./models/Card.js";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/cards", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM cards ORDER BY created_at DESC",
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


