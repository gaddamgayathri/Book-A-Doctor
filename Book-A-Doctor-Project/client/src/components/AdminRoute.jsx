import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const user = JSON.parse(
    localStorage.getItem("userData")
  );

  if (!user || user.type !== "admin") {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default AdminRoute;