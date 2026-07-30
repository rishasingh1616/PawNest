const express = require("express");
const router = express.Router();

const {
  listProducts,
  getProduct,
  getMyProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const { protect, authorize } = require("../middleware/auth");
const { upload } = require("../config/cloudinary");

router.get("/", listProducts);

router.get(
  "/mine/list",
  protect,
  authorize("vendor"),
  getMyProducts
);

router.post(
  "/",
  protect,
  authorize("vendor"),
  upload.single("image"),
  createProduct
);

router.put(
  "/:id",
  protect,
  authorize("vendor"),
  updateProduct
);

router.delete(
  "/:id",
  protect,
  authorize("vendor"),
  deleteProduct
);

router.get("/:id", getProduct);

module.exports = router;