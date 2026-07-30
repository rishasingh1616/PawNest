const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["treats", "toys", "grooming-products", "accessories", "food"],
      default: "treats",
    },
    description: { type: String, default: "" },
    petTypes: [{ type: String, enum: ["dog", "cat", "rabbit", "bird", "other"] }],
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    images: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
