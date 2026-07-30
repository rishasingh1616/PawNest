const mongoose = require("mongoose");

const groomerProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    bio: { type: String, default: "" },
    experienceYears: { type: Number, default: 0 },
    specialities: [{ type: String }], // e.g. ["dog haircuts", "de-shedding", "cat grooming"]
    serviceAreas: [{ type: String }], // pincodes or localities served
    availability: [
      {
        day: { type: String, enum: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
        slots: [{ type: String }], // e.g. ["09:00-11:00", "14:00-16:00"]
      },
    ],
    rating: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("GroomerProfile", groomerProfileSchema);
