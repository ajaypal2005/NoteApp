const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "config.env") });

// Connect to DB
require("./db.cjs");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ── Routes ─────────────────────────────────────────────────────────────────

// GET /api/notes  – placeholder (add Mongoose model later)
app.get("/api/notes", (req, res) => {
  res.json({ message: "Notes API is working!" });
});

// POST /api/notes  – placeholder
app.post("/api/notes", (req, res) => {
  const { title, details } = req.body;

  if (!title || !details) {
    return res.status(400).json({ error: "Title and details are required." });
  }

  // TODO: save to MongoDB using a Mongoose model
  res.status(201).json({ message: "Note received", note: { title, details } });
});

// DELETE /api/notes/:id
app.delete("/api/notes/:id", (req, res) => {
  const { id } = req.params;
  // TODO: delete from MongoDB using a Mongoose model
  res.json({ message: `Note ${id} deleted (stub)` });
});

// ── Start ──────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
