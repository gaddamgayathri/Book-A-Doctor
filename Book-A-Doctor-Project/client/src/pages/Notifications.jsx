import { useEffect, useState } from "react";
import axios from "axios";

function Notifications() {
  const [notifications, setNotifications] =
    useState([]);

  const user = JSON.parse(
    localStorage.getItem("userData")
  );
   const markAllRead = async () => {
  try {
    await axios.post(
      `http://localhost:8000/api/user/mark-all-notifications/${user._id}`
    );

    const updatedUser = {
      ...user,
      notification: [],
    };

    localStorage.setItem(
      "userData",
      JSON.stringify(updatedUser)
    );

    setNotifications([]);
  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
  const getUserNotifications = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/user/get-user-info/${user._id}`
      );

      setNotifications(
        res.data.user.notification
      );
    } catch (error) {
      console.log(error);
    }
  };

  if (user?._id) {
    getUserNotifications();
  }
}, [user?._id]);
  return (
    <div className="container mt-5">
      <h2> 🔔 Notifications</h2>
      <button
  className="btn btn-primary mb-3"
  onClick={markAllRead}
>
  Mark All As Read
</button>

      {notifications.length > 0 ? (
        notifications.map(
          (notification, index) => (
            <div
              key={index}
              className="card p-3 mt-3"
            >
              <p>
                {
                  notification.message
                }
              </p>
            </div>
          )
        )
      ) : (
        <h5>No Notifications</h5>
      )}
    </div>
  );
}

export default Notifications;