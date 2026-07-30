const asyncHandler = require("express-async-handler");
const Order = require("../models/Order");
const Product = require("../models/Product");

// @route POST /api/orders   (owner checks out cart)
// body: { items: [{ productId, qty }], shippingAddress }
const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress } = req.body;
  if (!items || !items.length) {
    res.status(400);
    throw new Error("Cart is empty");
  }

  const orderItems = [];
  let totalAmount = 0;

  for (const item of items) {
    const product = await Product.findById(item.productId);
    if (!product || !product.isActive) {
      res.status(404);
      throw new Error(`Product not available: ${item.productId}`);
    }
    if (product.stock < item.qty) {
      res.status(400);
      throw new Error(`Not enough stock for ${product.name}`);
    }
    orderItems.push({
      product: product._id,
      vendor: product.vendor,
      name: product.name,
      price: product.price,
      qty: item.qty,
    });
    totalAmount += product.price * item.qty;

    product.stock -= item.qty;
    await product.save();
  }

  const order = await Order.create({
    owner: req.user._id,
    items: orderItems,
    totalAmount,
    shippingAddress,
  });

  res.status(201).json(order);
});

// @route GET /api/orders/mine
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ owner: req.user._id }).sort("-createdAt");
  res.json(orders);
});

// @route GET /api/orders/vendor  (vendor sees orders containing their products)
const getVendorOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ "items.vendor": req.user._id })
    .populate("owner", "name phone")
    .sort("-createdAt");
  res.json(orders);
});

// @route PUT /api/orders/:id/status  (vendor updates order status)
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const allowed = ["shipped", "delivered", "cancelled"];
  if (!allowed.includes(status)) {
    res.status(400);
    throw new Error("Invalid status value");
  }
  const order = await Order.findOne({ _id: req.params.id, "items.vendor": req.user._id });
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  order.status = status;
  await order.save();
  res.json(order);
});

module.exports = { createOrder, getMyOrders, getVendorOrders, updateOrderStatus };
