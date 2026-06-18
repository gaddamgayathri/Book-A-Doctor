const Appointment = require("../models/AppointmentModel");

const bookAppointmentController = async (
  req,
  res
) => {
  try {
    const {
      doctorId,
      date,
      time,
    } = req.body;

    const existingAppointment =
      await Appointment.findOne({
        doctorId,
        date,
        time,
        status: {
          $ne: "rejected",
        },
      });

    if (existingAppointment) {
      return res.status(400).send({
        success: false,
        message:
          "This time slot is already booked",
      });
    }

    const appointment =
      new Appointment(req.body);

    await appointment.save();

    res.status(201).send({
      success: true,
      message:
        "Appointment Booked Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message:
        "Booking Failed",
    });
  }
};

const getAppointmentsController =
  async (req, res) => {
    try {
      const { userId } =
        req.params;

      const appointments =
        await Appointment.find({
          userId,
        });

      res.status(200).send({
        success: true,
        appointments,
      });
    } catch (error) {
      console.log(error);

      res.status(500).send({
        success: false,
        message:
          "Error Fetching Appointments",
      });
    }
  };

module.exports = {
  bookAppointmentController,
  getAppointmentsController,
};