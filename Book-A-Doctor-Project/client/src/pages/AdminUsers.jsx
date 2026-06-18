import { useEffect, useState } from "react";
import axios from "axios";

function AdminUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8000/api/admin/all-users"
        );

        setUsers(res.data.users);
      } catch (error) {
        console.log(error);
      }
    };

    getUsers();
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
        <h2 className="fw-bold text-primary">
          👥 Users
        </h2>

        <p className="text-muted mb-0">
          View all registered users
        </p>
      </div>

      {/* Users Table */}
      <div className="card shadow-sm border-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Doctor</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user._id}>
                    <td>
                      {user.fullName}
                    </td>

                    <td>
                      {user.email}
                    </td>

                    <td>
                      {user.phone}
                    </td>

                    <td>
                      <span className="badge bg-primary">
                        {user.type}
                      </span>
                    </td>

                    <td>
                      {user.isdoctor ? (
                        <span className="badge bg-success">
                          Doctor
                        </span>
                      ) : (
                        <span className="badge bg-secondary">
                          User
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center"
                  >
                    No Users Found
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

export default AdminUsers;