const Doctor = require("../models/DoctorModel");
const Appointment = require("../models/AppointmentModel");
const User = require("../models/UserModel");

// APPLY DOCTOR
const applyDoctorController = async (req, res) => {
  try {
    const doctor = new Doctor(req.body);

    await doctor.save();

    res.status(201).send({
      success: true,
      message:
        "Doctor Application Submitted Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Something went wrong",
    });
  }
};

// GET DOCTOR APPOINTMENTS
const getDoctorAppointmentsController = async (
  req,
  res
) => {
  try {
    const { doctorId } = req.params;

    const appointments =
      await Appointment.find({
        doctorId,
      });

    res.status(200).send({
      success: true,
      appointments,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error Fetching Appointments",
    });
  }
};

// UPDATE APPOINTMENT STATUS
const updateAppointmentStatusController =
  async (req, res) => {
    try {
      const { appointmentId, status } =
        req.body;

      const appointment =
         await Appointment.findByIdAndUpdate(
  appointmentId,
  { status },
  {
    returnDocument: "after",
  }
);
      const user = await User.findById(
        appointment.userId
      );

      if (user) {
        user.notification.push({
          type: "appointment-status",
          message:
            status === "approved"
              ? "Your appointment has been approved"
              : "Your appointment has been rejected",
          onClickPath: "/appointments",
        });

        await user.save();
      }

      res.status(200).send({
        success: true,
        message: "Status Updated",
      });
    } catch (error) {
      console.log(error);

      res.status(500).send({
        success: false,
        message:
          "Error Updating Status",
      });
    }
  };

// GET DOCTOR BY ID
const getDoctorByIdController = async (
  req,
  res
) => {
  try {
    const doctor = await Doctor.findById(
      req.params.id
    );

    res.status(200).send({
      success: true,
      doctor,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Doctor not found",
    });
  }
};

module.exports = {
  applyDoctorController,
  getDoctorAppointmentsController,
  updateAppointmentStatusController,
  getDoctorByIdController,
};