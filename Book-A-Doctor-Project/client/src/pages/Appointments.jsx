import { useEffect, useState } from "react";
import axios from "axios";

function Appointments() {
  const [appointments, setAppointments] =
    useState([]);

  const user = JSON.parse(
    localStorage.getItem("userData")
  );

  useEffect(() => {
    const getAppointments = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/appointment/all-appointments/${user._id}`
        );

        setAppointments(
          res.data.appointments
        );
      } catch (error) {
        console.log(error);
      }
    };

    if (user?._id) {
      getAppointments();
    }
  }, [user?._id]);

  return (
    <div className="container mt-5">
      <h2>My Appointments</h2>
<div className="table-responsive">
      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map(
            (appointment) => (
              <tr
                key={appointment._id}
              >
                <td>
                  {
                    appointment.doctorName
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
                  {
                    appointment.status
                  }
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
      </div>
    </div>
  );
}

export default Appointments;