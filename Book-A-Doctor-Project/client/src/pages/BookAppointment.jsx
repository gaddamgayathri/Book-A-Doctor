import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function BookAppointment() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("userData")
  );

  const [doctor, setDoctor] = useState(null);

  const [appointment, setAppointment] =
    useState({
      userId: user?._id,
      userName: user?.fullName,
      doctorId: doctorId,
      doctorName: "",
      date: "",
      time: "",
    });

  useEffect(() => {
    const getDoctor = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/doctor/${doctorId}`
        );

        setDoctor(res.data.doctor);

        setAppointment((prev) => ({
          ...prev,
          doctorName: `Dr. ${res.data.doctor.firstName} ${res.data.doctor.lastName}`,
        }));
      } catch (error) {
        console.log(error);
      }
    };

    getDoctor();
  }, [doctorId]);

  const handleChange = (e) => {
    setAppointment({
      ...appointment,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8000/api/appointment/book-appointment",
        appointment
      );

       toast.success(res.data.message);

navigate("/appointments");
    }  catch (error) {
  console.log(error);

  toast.error(
    error.response?.data?.message ||
      "Booking Failed"
  );
}
  };

  return (
    <div className="container mt-5">
      <h2>Book Appointment</h2>

      <form
        onSubmit={handleSubmit}
        className="card p-4"
      >
        <div className="mb-3">
          <strong>
            Doctor:
          </strong>{" "}
          {doctor
            ? `Dr. ${doctor.firstName} ${doctor.lastName}`
            : "Loading..."}
        </div>

        <input
          type="date"
          name="date"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="time"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <button className="btn btn-primary">
          Book Appointment
        </button>
      </form>
    </div>
  );
}

export default BookAppointment;