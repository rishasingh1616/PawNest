const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    groomer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true }, // e.g. "Full Grooming Package"
    category: {
      type: String,
      enum: ["bath-brush", "haircut", "nail-trim", "de-shedding", "spa", "full-package", "other"],
      default: "other",
    },
    description: { type: String, default: "" },
    petTypes: [{ type: String, enum: ["dog", "cat", "rabbit", "bird", "other"] }],
    price: { type: Number, required: true },
    durationMinutes: { type: Number, default: 60 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);
