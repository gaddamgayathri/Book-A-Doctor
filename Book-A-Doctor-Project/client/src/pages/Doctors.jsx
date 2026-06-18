import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

   useEffect(() => {
  const fetchDoctors = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/admin/all-doctors"
      );

      const approvedDoctors = res.data.doctors.filter(
        (doctor) => doctor.status === "approved"
      );

      setDoctors(approvedDoctors);
    } catch (error) {
      console.log(error);
    }
  };

  fetchDoctors();
}, []);

  return (
    <div className="container mt-5">
      <h2>Available Doctors</h2>

      <div className="row">
        {doctors.map((doctor) => (
          <div
            key={doctor._id}
            className="col-md-4 mt-3"
          >
            <div className="card p-3">
              <h4>
                Dr. {doctor.firstName}{" "}
                {doctor.lastName}
              </h4>

              <p>
                Specialization:
                {doctor.specialization}
              </p>

              <p>
                Experience:
                {doctor.experience}
              </p>

              <p>
                Fee:
                ₹{doctor.feesPerConsultation}
                    </p>
                    <button
  className="btn btn-primary"
  onClick={() =>
    navigate(
      `/book-appointment/${doctor._id}`
    )
  }
>
  Book Appointment
</button>
                    
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;