const express = require("express");

const {
  registerController,
  loginController,
  getUserInfoController,
  markAllNotificationsController,
} = require("../controllers/userController");

const router = express.Router();

router.post("/register", registerController);

router.post("/login", loginController);

router.get(
  "/get-user-info/:id",
  getUserInfoController
);

router.post(
  "/mark-all-notifications/:id",
  markAllNotificationsController
);

module.exports = router;