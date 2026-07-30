const asyncHandler = require("express-async-handler");
const Pet = require("../models/Pet");

// @route GET /api/pets  (owner's own pets)
const getMyPets = asyncHandler(async (req, res) => {
  const pets = await Pet.find({ owner: req.user._id }).sort("-createdAt");
  res.json(pets);
});

// @route POST /api/pets
const createPet = asyncHandler(async (req, res) => {
  const pet = await Pet.create({ ...req.body, owner: req.user._id });
  res.status(201).json(pet);
});

// @route PUT /api/pets/:id
const updatePet = asyncHandler(async (req, res) => {
  const pet = await Pet.findOne({ _id: req.params.id, owner: req.user._id });
  if (!pet) {
    res.status(404);
    throw new Error("Pet not found");
  }
  Object.assign(pet, req.body);
  await pet.save();
  res.json(pet);
});

// @route DELETE /api/pets/:id
const deletePet = asyncHandler(async (req, res) => {
  const pet = await Pet.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!pet) {
    res.status(404);
    throw new Error("Pet not found");
  }
  res.json({ message: "Pet removed" });
});

module.exports = { getMyPets, createPet, updatePet, deletePet };
