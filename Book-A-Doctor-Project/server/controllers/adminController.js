const User = require("../models/UserModel");
const Doctor = require("../models/DoctorModel");
 

// GET ALL DOCTORS
const getAllDoctorsController = async (
  req,
  res
) => {
  try {
    const doctors = await Doctor.find();

    res.status(200).send({
      success: true,
      doctors,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error Fetching Doctors",
    });
  }
};

// APPROVE DOCTOR
const approveDoctorController = async (
  req,
  res
) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      {
        status: "approved",
      },
      { 
  returnDocument: "after",
 }
    );

    const user = await User.findById(
      doctor.userId
    );

    if (user) {
      user.isdoctor = true;

      user.notification.push({
        type: "doctor-approved",
        message:
          "Your doctor application has been approved",
        onClickPath:
          "/doctor-dashboard",
      });

      await user.save();
    }

    res.status(200).send({
      success: true,
      message:
        "Doctor Approved Successfully",
      doctor,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message:
        "Error Approving Doctor",
    });
  }
};

// GET ALL USERS
const getAllUsersController = async (
  req,
  res
) => {
  try {
    const users = await User.find();

    res.status(200).send({
      success: true,
      users,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error Fetching Users",
    });
  }
};
const getAdminStatsController =
  async (req, res) => {
    try {
      const totalUsers =
        await User.countDocuments();

      const totalDoctors =
        await Doctor.countDocuments();

      const approvedDoctors =
        await Doctor.countDocuments({
          status: "approved",
        });

      const pendingDoctors =
        await Doctor.countDocuments({
          status: "pending",
        });

      res.status(200).send({
        success: true,
        totalUsers,
        totalDoctors,
        approvedDoctors,
        pendingDoctors,
      });
    } catch (error) {
      console.log(error);

      res.status(500).send({
        success: false,
        message:
          "Error Fetching Statistics",
      });
    }
  };

  module.exports = {
  getAllDoctorsController,
  approveDoctorController,
  getAllUsersController,
  getAdminStatsController,
};