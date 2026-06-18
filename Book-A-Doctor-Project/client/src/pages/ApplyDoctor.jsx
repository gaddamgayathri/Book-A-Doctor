import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function ApplyDoctor() {
  const user = JSON.parse(
    localStorage.getItem("userData")
  );

  const [doctor, setDoctor] = useState({
    userId: user?._id,
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    specialization: "",
    experience: "",
    feesPerConsultation: "",
  });

  const handleChange = (e) => {
    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:8000/api/doctor/apply-doctor",
        doctor
      );

      toast.success(
        "Application Submitted Successfully"
      );

      setTimeout(() => {
        window.location.href =
          "/dashboard";
      }, 1000);
    } catch (error) {
      console.log(error);

      toast.error(
        "Application Failed"
      );
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">
        🩺 Apply As Doctor
      </h2>

      <form
        onSubmit={handleSubmit}
        className="card shadow-sm border-0 p-4 mx-auto"
        style={{
          maxWidth: "900px",
          borderRadius: "15px",
        }}
      >
        <h4 className="mb-3">
          Personal Details
        </h4>

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          className="form-control mb-4"
          onChange={handleChange}
          required
        />

        <h4 className="mb-3">
          Professional Details
        </h4>

        <input
          type="text"
          name="specialization"
          placeholder="Specialization"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="experience"
          placeholder="Experience (Years)"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="feesPerConsultation"
          placeholder="Fees Per Consultation"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        
        <button className="btn btn-success">
          Submit Application
        </button>
      </form>
    </div>
  );
}

export default ApplyDoctor;