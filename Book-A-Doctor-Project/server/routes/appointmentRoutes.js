const express = require("express");

const {
  bookAppointmentController,
  getAppointmentsController,
} = require("../controllers/appointmentController");

const router = express.Router();

router.post(
  "/book-appointment",
  bookAppointmentController
);

 router.get(
  "/all-appointments/:userId",
  getAppointmentsController
);

module.exports = router;