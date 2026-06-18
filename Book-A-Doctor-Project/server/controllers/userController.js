const User = require("../models/UserModel");
const Doctor = require("../models/DoctorModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
const registerController = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      phone,
      type,
    } = req.body;

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {
      return res.status(400).send({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = new User({
      fullName,
      email,
      password: hashedPassword,
      phone,
      type,
    });

    await user.save();

    res.status(201).send({
      success: true,
      message:
        "User Registered Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Registration Failed",
    });
  }
};

// LOGIN
const loginController = async (
  req,
  res
) => {
  try {
    const { email, password } =
      req.body;

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    const match =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!match) {
      return res.status(400).send({
        success: false,
        message: "Invalid Password",
      });
    }

    const doctor =
      await Doctor.findOne({
        userId: user._id,
        status: "approved",
      });

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).send({
      success: true,
      message: "Login Successful",
      token,
      user,
      doctor,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Login Failed",
    });
  }
};

// GET USER INFO
const getUserInfoController =
  async (req, res) => {
    try {
      const user =
        await User.findById(
          req.params.id
        );

      res.status(200).send({
        success: true,
        user,
      });
    } catch (error) {
      console.log(error);

      res.status(500).send({
        success: false,
        message:
          "Error fetching user",
      });
    }
  };
  const markAllNotificationsController =
  async (req, res) => {
    try {
      const user = await User.findById(
        req.params.id
      );

      user.seennotification.push(
        ...user.notification
      );

      user.notification = [];

      await user.save();

      res.status(200).send({
        success: true,
        message:
          "Notifications Marked As Read",
      });
    } catch (error) {
      console.log(error);

      res.status(500).send({
        success: false,
        message:
          "Error Marking Notifications",
      });
    }
  };

module.exports = {
  registerController,
  loginController,
  getUserInfoController,
  markAllNotificationsController,
};