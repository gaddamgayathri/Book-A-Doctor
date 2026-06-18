const express = require("express");

const {
  getAllDoctorsController,
  approveDoctorController,
  getAllUsersController,
  getAdminStatsController,
} = require("../controllers/adminController");
const router = express.Router();

router.get("/all-doctors", getAllDoctorsController);
router.get(
  "/all-users",
  getAllUsersController
);

router.put(
  "/approve-doctor/:id",
  approveDoctorController
);
router.get(
  "/admin-stats",
  getAdminStatsController
);

module.exports = router;