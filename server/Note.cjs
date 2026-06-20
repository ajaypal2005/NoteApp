// Note.cjs  –  Mongoose model for a note
const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title:   { type: String, required: true, trim: true },
    details: { type: String, required: true, trim: true },
  },
  { timestamps: true }          // adds createdAt & updatedAt automatically
);

module.exports = mongoose.model("Note", noteSchema);
