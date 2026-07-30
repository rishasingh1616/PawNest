const asyncHandler = require("express-async-handler");
const Service = require("../models/Service");

// @route GET /api/services   (public, filter by category/petType)
const listServices = asyncHandler(async (req, res) => {
  const { category, petType, groomer } = req.query;
  const filter = { isActive: true };
  if (category) filter.category = category;
  if (petType) filter.petTypes = petType;
  if (groomer) filter.groomer = groomer;

  const services = await Service.find(filter).populate("groomer", "name avatar address");
  res.json(services);
});

// @route GET /api/services/mine  (groomer's own services)
const getMyServices = asyncHandler(async (req, res) => {
  const services = await Service.find({ groomer: req.user._id }).sort("-createdAt");
  res.json(services);
});

// @route POST /api/services
const createService = asyncHandler(async (req, res) => {
  const service = await Service.create({ ...req.body, groomer: req.user._id });
  res.status(201).json(service);
});

// @route PUT /api/services/:id
const updateService = asyncHandler(async (req, res) => {
  const service = await Service.findOne({ _id: req.params.id, groomer: req.user._id });
  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }
  Object.assign(service, req.body);
  await service.save();
  res.json(service);
});

// @route DELETE /api/services/:id
const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findOneAndDelete({ _id: req.params.id, groomer: req.user._id });
  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }
  res.json({ message: "Service removed" });
});

module.exports = { listServices, getMyServices, createService, updateService, deleteService };
