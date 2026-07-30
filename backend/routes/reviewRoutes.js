const express = require("express");
const router = express.Router();
const { createReview, getGroomerReviews } = require("../controllers/reviewController");
const { protect, authorize } = require("../middleware/auth");

router.post("/", protect, authorize("owner"), createReview);
router.get("/groomer/:groomerId", getGroomerReviews); // public

module.exports = router;
