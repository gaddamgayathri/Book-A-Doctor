const doctorRoutes = require("./routes/doctorRoutes");
const userRoutes = require("./routes/userRoutes");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const adminRoutes = require("./routes/adminRoutes");
const appointmentRoutes = require(
  "./routes/appointmentRoutes"
);

const connectDB = require("./config/connectDB");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Doctor Appointment Backend Running");
});

const PORT = process.env.PORT || 8000;
app.use("/api/user", userRoutes);
app.use("/api/doctor", doctorRoutes);
app.use("/api/admin", adminRoutes);
app.use(
  "/api/appointment",
  appointmentRoutes
);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});