const mongoose = require("mongoose");

const petSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    species: { type: String, enum: ["dog", "cat", "rabbit", "bird", "other"], required: true },
    breed: { type: String, default: "Mixed / Unknown" },
    age: { type: Number },
    weightKg: { type: Number },
    gender: { type: String, enum: ["male", "female", "unknown"], default: "unknown" },
    temperament: { type: String, default: "" }, // e.g. friendly, anxious, aggressive-with-strangers
    medicalNotes: { type: String, default: "" },
    photo: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pet", petSchema);
