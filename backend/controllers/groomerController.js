const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const GroomerProfile = require("../models/GroomerProfile");
const Service = require("../models/Service");

// @route GET /api/groomers   (public - browse/search verified groomers)
const listGroomers = asyncHandler(async (req, res) => {
  const { area, speciality } = req.query;

  const userFilter = { role: "groomer", isVerified: true, isActive: true };
  const users = await User.find(userFilter).select("name avatar address");

  const profileFilter = { user: { $in: users.map((u) => u._id) } };
  if (area) profileFilter.serviceAreas = area;
  if (speciality) profileFilter.specialities = speciality;

  const profiles = await GroomerProfile.find(profileFilter).populate(
    "user",
    "name avatar address"
  );

  res.json(profiles);
});

// @route GET /api/groomers/:userId  (public profile + services)
const getGroomerProfile = asyncHandler(async (req, res) => {
  const profile = await GroomerProfile.findOne({ user: req.params.userId }).populate(
    "user",
    "name avatar address"
  );
  if (!profile) {
    res.status(404);
    throw new Error("Groomer not found");
  }
  const services = await Service.find({ groomer: req.params.userId, isActive: true });
  res.json({ profile, services });
});

// @route GET /api/groomers/me/profile  (groomer's own profile)
const getMyGroomerProfile = asyncHandler(async (req, res) => {
  let profile = await GroomerProfile.findOne({ user: req.user._id });
  if (!profile) {
    profile = await GroomerProfile.create({ user: req.user._id });
  }
  res.json(profile);
});

// @route PUT /api/groomers/me/profile
const updateMyGroomerProfile = asyncHandler(async (req, res) => {
  const profile = await GroomerProfile.findOneAndUpdate(
    { user: req.user._id },
    { $set: req.body },
    { new: true, upsert: true }
  );
  res.json(profile);
});

module.exports = {
  listGroomers,
  getGroomerProfile,
  getMyGroomerProfile,
  updateMyGroomerProfile,
};
