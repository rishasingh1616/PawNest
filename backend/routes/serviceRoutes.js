const express = require("express");
const router = express.Router();
const {
  listServices,
  getMyServices,
  createService,
  updateService,
  deleteService,
} = require("../controllers/serviceController");
const { protect, authorize } = require("../middleware/auth");

router.get("/", listServices); // public
router.get("/mine", protect, authorize("groomer"), getMyServices);
router.post("/", protect, authorize("groomer"), createService);
router.put("/:id", protect, authorize("groomer"), updateService);
router.delete("/:id", protect, authorize("groomer"), deleteService);

module.exports = router;
