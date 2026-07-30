const express = require("express");
const router = express.Router();
const { getMyPets, createPet, updatePet, deletePet } = require("../controllers/petController");
const { protect, authorize } = require("../middleware/auth");

router.use(protect, authorize("owner"));

router.route("/").get(getMyPets).post(createPet);
router.route("/:id").put(updatePet).delete(deletePet);

module.exports = router;
