import { Navigate } from "react-router-dom";

function DoctorRoute({ children }) {
  const doctor =
    JSON.parse(
      localStorage.getItem(
        "doctorData"
      )
    );

  if (!doctor) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default DoctorRoute;