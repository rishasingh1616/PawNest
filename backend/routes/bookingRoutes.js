const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
  getGroomerBookings,
  updateBookingStatus,
  cancelBooking,
  updateBookingPayment,
} = require("../controllers/bookingController");

const { protect, authorize } = require("../middleware/auth");

// Owner
router.post("/", protect, authorize("owner"), createBooking);
router.get("/mine", protect, authorize("owner"), getMyBookings);
router.put("/:id/cancel", protect, authorize("owner"), cancelBooking);

// ⭐ NEW PAYMENT ROUTE
router.put(
  "/:id/payment",
  protect,
  authorize("owner"),
  updateBookingPayment
);

// Groomer
router.get("/groomer", protect, authorize("groomer"), getGroomerBookings);
router.put("/:id/status", protect, authorize("groomer"), updateBookingStatus);

module.exports = router;