const asyncHandler = require("express-async-handler");
const Booking = require("../models/Booking");
const Service = require("../models/Service");
const Pet = require("../models/Pet");

// @route POST /api/bookings   (owner creates a booking)
const createBooking = asyncHandler(async (req, res) => {
  const { petId, groomerId, serviceId, date, timeSlot, address, notes,paymentMethod } = req.body;

  const pet = await Pet.findOne({ _id: petId, owner: req.user._id });
  if (!pet) {
    res.status(404);
    throw new Error("Pet not found in your account");
  }

  const service = await Service.findOne({ _id: serviceId, groomer: groomerId, isActive: true });
  if (!service) {
    res.status(404);
    throw new Error("Selected service is not available from this groomer");
  }
  const allowedPaymentMethods = ["pay-after-service", "online"];

  const finalPaymentMethod = allowedPaymentMethods.includes(paymentMethod)
    ? paymentMethod  : "pay-after-service";

  const booking = await Booking.create({
    owner: req.user._id,
    pet: petId,
    groomer: groomerId,
    service: serviceId,
    date,
    timeSlot,
    address,
    notes,
    price: service.price,
    paymentMethod: finalPaymentMethod,
    paymentStatus: "unpaid",
  });

  res.status(201).json(booking);
});

// @route GET /api/bookings/mine  (owner sees their bookings)
const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ owner: req.user._id })
    .populate("pet", "name species photo")
    .populate("groomer", "name avatar phone")
    .populate("service", "name category price durationMinutes")
    .sort("-date");
  res.json(bookings);
});

// @route GET /api/bookings/groomer  (groomer sees bookings assigned to them)
const getGroomerBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ groomer: req.user._id })
    .populate("pet", "name species photo temperament")
    .populate("owner", "name phone address")
    .populate("service", "name category price durationMinutes")
    .sort("-date");
  res.json(bookings);
});

// @route PUT /api/bookings/:id/status  (groomer updates status)
const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const allowed = ["confirmed", "in-progress", "completed", "cancelled"];
  if (!allowed.includes(status)) {
    res.status(400);
    throw new Error("Invalid status value");
  }

  const booking = await Booking.findOne({ _id: req.params.id, groomer: req.user._id });
  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }
  booking.status = status;
  await booking.save();
  res.json(booking);
});

// @route PUT /api/bookings/:id/cancel  (owner cancels their own pending/confirmed booking)
const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findOne({ _id: req.params.id, owner: req.user._id });
  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }
  if (["completed", "cancelled"].includes(booking.status)) {
    res.status(400);
    throw new Error("This booking can no longer be cancelled");
  }
  booking.status = "cancelled";
  await booking.save();
  res.json(booking);
});

const updateBookingPayment = asyncHandler(async (req, res) => {
  const booking = await Booking.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }

  if (booking.paymentMethod !== "online") {
    res.status(400);
    throw new Error("This booking was not created for online payment");
  }

  if (booking.status === "cancelled") {
    res.status(400);
    throw new Error("A cancelled booking cannot be paid");
  }

  if (booking.paymentStatus === "paid") {
    res.status(400);
    throw new Error("This booking has already been paid");
  }

  booking.paymentStatus = "paid";
  await booking.save();

  res.json(booking);
});
module.exports = {
  createBooking,
  getMyBookings,
  getGroomerBookings,
  updateBookingStatus,
  updateBookingPayment,
  cancelBooking,
};
