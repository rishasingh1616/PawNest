const express = require("express");
const router = express.Router();
const {
  listGroomers,
  getGroomerProfile,
  getMyGroomerProfile,
  updateMyGroomerProfile,
} = require("../controllers/groomerController");
const { protect, authorize } = require("../middleware/auth");

router.get("/", listGroomers); // public search
router.get(
  "/me/profile",
  protect,
  authorize("groomer"),
  getMyGroomerProfile
);
router.put(
  "/me/profile",
  protect,
  authorize("groomer"),
  updateMyGroomerProfile
);
router.get("/:userId", getGroomerProfile); // public profile page

module.exports = router;
