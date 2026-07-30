const express = require("express");
const router = express.Router();
const { getStats, listUsers, verifyUser, setUserActive } = require("../controllers/adminController");
const { protect, authorize } = require("../middleware/auth");

router.use(protect, authorize("admin"));

router.get("/stats", getStats);
router.get("/users", listUsers);
router.put("/users/:id/verify", verifyUser);
router.put("/users/:id/deactivate", setUserActive);

module.exports = router;
