const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const Booking = require("../models/Booking");
const Order = require("../models/Order");

// @route GET /api/admin/stats
const getStats = asyncHandler(async (req, res) => {
  const [totalOwners, totalGroomers, totalVendors, pendingVerifications, totalBookings, totalOrders] =
    await Promise.all([
      User.countDocuments({ role: "owner" }),
      User.countDocuments({ role: "groomer" }),
      User.countDocuments({ role: "vendor" }),
      User.countDocuments({ role: { $in: ["groomer", "vendor"] }, isVerified: false }),
      Booking.countDocuments(),
      Order.countDocuments(),
    ]);

  res.json({ totalOwners, totalGroomers, totalVendors, pendingVerifications, totalBookings, totalOrders });
});

// @route GET /api/admin/users?role=groomer
const listUsers = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  const users = await User.find(filter).sort("-createdAt");
  res.json(users);
});

// @route PUT /api/admin/users/:id/verify
const verifyUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  user.isVerified = true;
  await user.save();
  res.json(user);
});

// @route PUT /api/admin/users/:id/deactivate
const setUserActive = asyncHandler(async (req, res) => {
  const { isActive } = req.body;
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  user.isActive = !!isActive;
  await user.save();
  res.json(user);
});

module.exports = { getStats, listUsers, verifyUser, setUserActive };
