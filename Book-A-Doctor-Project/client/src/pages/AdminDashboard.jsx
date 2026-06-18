import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function AdminDashboard() {
  const [doctors, setDoctors] = useState([]);
  const [totalUsers, setTotalUsers] =
    useState(0);
  const [totalDoctors, setTotalDoctors] =
    useState(0);
  const [approvedDoctors, setApprovedDoctors] =
    useState(0);
  const [pendingDoctors, setPendingDoctors] =
    useState(0);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    localStorage.removeItem("doctorData");

    window.location.href = "/login";
  };

  const getDoctors = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/admin/all-doctors"
      );

      setDoctors(res.data.doctors);
    } catch (error) {
      console.log(error);
    }
  };

  const getStats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/admin/admin-stats"
      );

      setTotalUsers(
        res.data.totalUsers
      );

      setTotalDoctors(
        res.data.totalDoctors
      );

      setApprovedDoctors(
        res.data.approvedDoctors
      );

      setPendingDoctors(
        res.data.pendingDoctors
      );
    } catch (error) {
      console.log(error);
    }
  };

  const approveDoctor = async (id) => {
    try {
      await axios.put(
        `http://localhost:8000/api/admin/approve-doctor/${id}`
      );

      toast.success(
        "Doctor Approved"
      );

      getDoctors();
      getStats();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await getDoctors();
      await getStats();
    };

    loadData();
  }, []);

  return (
    <div className="container mt-5">
      {/* Header */}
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
              👑 Admin Dashboard
            </h2>

            <p className="text-muted mb-0">
              Manage doctors, users and approvals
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

      {/* Stats */}
      <div className="row mb-4">
        <div className="col-12 col-sm-6 col-lg-3 mb-3">
          <div className="card shadow-sm border-0 text-center p-3">
            <h5>👥 Total Users</h5>
            <h2 className="text-primary">
              {totalUsers}
            </h2>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 mb-3">
          <div className="card shadow-sm border-0 text-center p-3">
            <h5>🩺 Total Doctors</h5>
            <h2 className="text-info">
              {totalDoctors}
            </h2>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 mb-3">
          <div className="card shadow-sm border-0 text-center p-3">
            <h5>✅ Approved</h5>
            <h2 className="text-success">
              {approvedDoctors}
            </h2>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-lg-3 mb-3">
          <div className="card shadow-sm border-0 text-center p-3">
            <h5>⏳ Pending</h5>
            <h2 className="text-warning">
              {pendingDoctors}
            </h2>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-4">
        <button
          className="btn btn-outline-primary me-2"
          onClick={() =>
            (window.location.href =
              "/admin-dashboard")
          }
        >
          🩺 Doctors
        </button>

        <button
          className="btn btn-outline-success"
          onClick={() =>
            (window.location.href =
              "/admin-users")
          }
        >
          👥 Users
        </button>
      </div>

      {/* Doctor Applications */}
      <h4 className="mb-3">
        Doctor Applications
      </h4>

      <div className="card shadow-sm border-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Fee</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map(
                (doctor) => (
                  <tr key={doctor._id}>
                    <td>
                      {
                        doctor.firstName
                      }{" "}
                      {
                        doctor.lastName
                      }
                    </td>

                    <td>
                      {
                        doctor.specialization
                      }
                    </td>

                    <td>
                      {
                        doctor.experience
                      }
                    </td>

                    <td>
                      {
                        doctor.feesPerConsultation
                      }
                    </td>

                    <td>
                      {doctor.status ===
                      "approved" ? (
                        <span className="badge bg-success">
                          Approved
                        </span>
                      ) : (
                        <span className="badge bg-warning text-dark">
                          Pending
                        </span>
                      )}
                    </td>

                    <td>
                      {doctor.status ===
                      "pending" ? (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() =>
                            approveDoctor(
                              doctor._id
                            )
                          }
                        >
                          Approve
                        </button>
                      ) : (
                        <span className="text-success fw-bold">
                          Approved
                        </span>
                      )}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;