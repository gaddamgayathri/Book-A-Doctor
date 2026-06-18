import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
 

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("userData")
  );

  const [notificationCount, setNotificationCount] =
    useState(0);

  useEffect(() => {
    const getUserInfo = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/user/get-user-info/${user._id}`
        );

        setNotificationCount(
          res.data.user.notification.length
        );
      } catch (error) {
        console.log(error);
      }
    };

    if (user?._id) {
      getUserInfo();
    }
  }, [user?._id]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    localStorage.removeItem("doctorData");

    navigate("/login");
  };

  return (
    <div className="container mt-5">
      {/* Welcome Section */}
      <div
        className="card shadow-sm border-0 p-4 mb-4"
        style={{
          borderLeft:
            "5px solid #0d6efd",
        }}
      >
        <h2 className="fw-bold">
          👋 Welcome Back,{" "}
          {user?.fullName}
        </h2>

        <p className="text-muted mb-0">
          Manage your appointments and
          healthcare
        </p>
      </div>

      {/* Summary Cards */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div
            className="card shadow-sm border-0 text-center p-4 dashboard-card"
            onClick={() =>
              navigate("/notifications")
            }
            style={{
              cursor: "pointer",
            }}
          >
            <h1 className="text-warning">
              🔔
            </h1>

            <h5>Notifications</h5>

            <h3 className="text-danger">
              {notificationCount}
            </h3>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div
            className="card shadow-sm border-0 text-center p-4 dashboard-card"
            onClick={() =>
              navigate("/appointments")
            }
            style={{
              cursor: "pointer",
            }}
          >
            <h1 className="text-success">
              📅
            </h1>

            <h5>Appointments</h5>

            <p className="mb-0">
              View Details
            </p>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div
            className="card shadow-sm border-0 text-center p-4 dashboard-card"
            onClick={() =>
              navigate("/profile")
            }
            style={{
              cursor: "pointer",
            }}
          >
            <h1 className="text-info">
              👤
            </h1>

            <h5>Profile</h5>

            <p className="mb-0">
              View Details
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card shadow-sm border-0 p-4">
        <h4 className="mb-4">
          ⚡ Quick Actions
        </h4>

        <div className="d-grid gap-3">
          <button
            className="btn btn-outline-primary"
            onClick={() =>
              navigate("/apply-doctor")
            }
          >
            🩺 Apply As Doctor
          </button>

          <button
            className="btn btn-outline-success"
            onClick={() =>
              navigate("/doctors")
            }
          >
            👨‍⚕️ View Doctors
          </button>

          <button
            className="btn btn-outline-danger"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;