const asyncHandler = require("express-async-handler");
const Review = require("../models/Review");
const Booking = require("../models/Booking");
const GroomerProfile = require("../models/GroomerProfile");

// @route POST /api/reviews   (owner reviews a completed booking)
const createReview = asyncHandler(async (req, res) => {
  const { bookingId, rating, comment } = req.body;

  const booking = await Booking.findOne({ _id: bookingId, owner: req.user._id });
  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }
  if (booking.status !== "completed") {
    res.status(400);
    throw new Error("You can only review completed grooming sessions");
  }

  const existing = await Review.findOne({ booking: bookingId });
  if (existing) {
    res.status(400);
    throw new Error("This booking has already been reviewed");
  }

  const review = await Review.create({
    booking: bookingId,
    owner: req.user._id,
    groomer: booking.groomer,
    rating,
    comment,
  });

  const profile = await GroomerProfile.findOne({ user: booking.groomer });
  if (profile) {
    const newCount = profile.ratingCount + 1;
    const newAvg = (profile.rating * profile.ratingCount + rating) / newCount;
    profile.rating = Math.round(newAvg * 10) / 10;
    profile.ratingCount = newCount;
    await profile.save();
  }

  res.status(201).json(review);
});

// @route GET /api/reviews/groomer/:groomerId  (public)
const getGroomerReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ groomer: req.params.groomerId })
    .populate("owner", "name")
    .sort("-createdAt");
  res.json(reviews);
});

module.exports = { createReview, getGroomerReviews };
