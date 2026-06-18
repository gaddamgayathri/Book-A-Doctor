import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function DoctorDashboard() {
  const [appointments, setAppointments] =
    useState([]);

  const navigate = useNavigate();

  const doctor = JSON.parse(
    localStorage.getItem("doctorData")
  );

  const doctorId = doctor?._id;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    localStorage.removeItem("doctorData");

    navigate("/login");
  };

  useEffect(() => {
    const getAppointments = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/doctor/appointments/${doctorId}`
        );

        setAppointments(
          res.data.appointments
        );
      } catch (error) {
        console.log(error);
      }
    };

    if (doctorId) {
      getAppointments();
    }
  }, [doctorId]);

  const updateStatus = async (
    appointmentId,
    status
  ) => {
    try {
      await axios.post(
        "http://localhost:8000/api/doctor/update-status",
        {
          appointmentId,
          status,
        }
      );

      toast.success("Status Updated");

      setAppointments((prev) =>
        prev.map((appointment) =>
          appointment._id === appointmentId
            ? {
                ...appointment,
                status,
              }
            : appointment
        )
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed To Update Status"
      );
    }
  };

  if (!doctor) {
    return (
      <div className="container mt-5">
        <h3>
          Please login as an approved
          doctor
        </h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      {/* Welcome Card */}
      <div
        className="card shadow-sm border-0 p-4 mb-4"
        style={{
          borderLeft:
            "5px solid #0d6efd",
        }}
      >
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h2 className="fw-bold text-primary">
              🩺 Doctor Dashboard
            </h2>

            <h4 className="mt-3">
              Welcome, Dr.{" "}
              {doctor?.firstName}{" "}
              {doctor?.lastName}
            </h4>

            <p className="text-muted mb-0">
              Manage your appointments
              and patient requests
            </p>
          </div>

          <button
            className="btn btn-outline-danger"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      <h4 className="mb-3">
        📅 Appointments
      </h4>

      <div className="card shadow-sm border-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Date of Appointment</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {appointments.length > 0 ? (
                appointments.map(
                  (appointment) => (
                    <tr
                      key={
                        appointment._id
                      }
                    >
                      <td>
                        {
                          appointment.userName
                        }
                      </td>

                      <td>
                        {appointment.date}
                      </td>

                       <td>
  {new Date(
    `1970-01-01T${appointment.time}`
  ).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })}
</td>

                      <td>
                        {appointment.status ===
                          "approved" && (
                          <span className="badge bg-success">
                            Approved
                          </span>
                        )}

                        {appointment.status ===
                          "rejected" && (
                          <span className="badge bg-danger">
                            Rejected
                          </span>
                        )}

                        {appointment.status ===
                          "pending" && (
                          <span className="badge bg-warning text-dark">
                            Pending
                          </span>
                        )}
                      </td>

                      <td>
                        {appointment.status ===
                        "pending" ? (
                          <>
                            <button
                              className="btn btn-success me-2"
                              onClick={() =>
                                updateStatus(
                                  appointment._id,
                                  "approved"
                                )
                              }
                            >
                              Approve
                            </button>

                            <button
                              className="btn btn-danger"
                              onClick={() =>
                                updateStatus(
                                  appointment._id,
                                  "rejected"
                                )
                              }
                            >
                              Reject
                            </button>
                          </>
                        ) : (
                          <span className="text-muted">
                            Action Completed
                          </span>
                        )}
                      </td>
                    </tr>
                  )
                )
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center"
                  >
                    No Appointments Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;