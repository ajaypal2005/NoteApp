const express = require("express");
const cors    = require("cors");
const path    = require("path");
require("dotenv").config({ path: path.join(__dirname, "config.env") });

// ── DB connection ───────────────────────────────────────────────────────────
require("./db.cjs");

// ── Mongoose model ──────────────────────────────────────────────────────────
const Note = require("./Note.cjs");

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || "*",
}));

app.use(express.json());

// ── Routes ──────────────────────────────────────────────────────────────────

// GET  /api/notes  – fetch all notes (newest first)
app.get("/api/notes", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/notes  – create a new note
app.post("/api/notes", async (req, res) => {
  const { title, details } = req.body;

  if (!title || !details) {
    return res.status(400).json({ error: "Title and details are required." });
  }

  try {
    const note = await Note.create({ title, details });
    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/notes/:id  – delete a note by its MongoDB _id
app.delete("/api/notes/:id", async (req, res) => {
  try {
    const deleted = await Note.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Note not found." });
    res.json({ message: "Note deleted successfully.", id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
