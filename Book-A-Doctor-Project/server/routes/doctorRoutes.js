const express = require("express");

const {
  applyDoctorController,
  getDoctorAppointmentsController,
  updateAppointmentStatusController,
  getDoctorByIdController,
} = require("../controllers/doctorController");

const router = express.Router();

router.post(
  "/apply-doctor",
  applyDoctorController
);

router.get(
  "/appointments/:doctorId",
  getDoctorAppointmentsController
);

router.post(
  "/update-status",
  updateAppointmentStatusController
);

router.get(
  "/:id",
  getDoctorByIdController
);

module.exports = router;