const asyncHandler = require("express-async-handler");
const Product = require("../models/Product");

// @route GET /api/products  (public store - treats, toys, grooming products)
const listProducts = asyncHandler(async (req, res) => {
  const { category, petType, vendor } = req.query;
  const filter = { isActive: true };
  if (category) filter.category = category;
  if (petType) filter.petTypes = petType;
  if (vendor) filter.vendor = vendor;

  const products = await Product.find(filter).populate("vendor", "name");
  res.json(products);
});

// @route GET /api/products/:id
const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate("vendor", "name");
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json(product);
});

// @route GET /api/products/mine/list  (vendor's own products)
const getMyProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ vendor: req.user._id }).sort("-createdAt");
  res.json(products);
});

// @route POST /api/products
const createProduct = asyncHandler(async (req, res) => {
  const {
    name,category,description,petTypes,price,stock,isActive,
  } = req.body;

  if (!name || price === undefined) {
    res.status(400);
    throw new Error("Product name and price are required");
  }

  const images = req.file ? [req.file.path] : [];

  let parsedPetTypes = [];

  if (petTypes) {
    if (Array.isArray(petTypes)) {
      parsedPetTypes = petTypes;
    } else {
      try {
        parsedPetTypes = JSON.parse(petTypes);
      } catch {
        parsedPetTypes = [petTypes];
      }
    }
  }

  const product = await Product.create({
    vendor: req.user._id,
    name,
    category,
    description,
    petTypes: parsedPetTypes,
    price: Number(price),
    stock: Number(stock || 0),
    images,
    isActive:
      isActive === undefined
        ? true
        : isActive === true || isActive === "true",
  });

  res.status(201).json(product);
});

// @route PUT /api/products/:id
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ _id: req.params.id, vendor: req.user._id });
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  Object.assign(product, req.body);
  await product.save();
  res.json(product);
});

// @route DELETE /api/products/:id
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOneAndDelete({ _id: req.params.id, vendor: req.user._id });
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json({ message: "Product removed" });
});

module.exports = {
  listProducts,
  getProduct,
  getMyProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};
