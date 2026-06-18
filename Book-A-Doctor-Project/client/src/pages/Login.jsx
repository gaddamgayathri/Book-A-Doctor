import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] =
    useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
  if (location.state?.message) {
    toast.success(
      location.state.message
    );
  }
}, [location]);
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8000/api/user/login",
        user
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "userData",
        JSON.stringify(res.data.user)
      );
      localStorage.setItem(
  "doctorData",
  JSON.stringify(res.data.doctor)
      );  
      toast.success("Login Successful");

if (res.data.user.type === "admin") {
  navigate("/admin-dashboard");
} else if (res.data.user.isdoctor) {
  navigate("/doctor-dashboard");
} else {
  navigate("/dashboard");
}
    } catch (error) {
      toast.error("Login Failed");
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">
       <div className="text-center mb-4">
  <h2 className="fw-bold">
    🔐 Login
  </h2>

  <p className="text-muted">
    Welcome back! Login to your account.
  </p>
</div>
       <form
  onSubmit={handleSubmit}
  className="card shadow border-0 p-4 mx-auto"
  style={{
    maxWidth: "500px",
    borderRadius: "15px",
  }}
>
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-3"
          value={user.email}
          onChange={handleChange}
          required
        />

         <div className="input-group mb-3">
  <input
    type={
      showPassword
        ? "text"
        : "password"
    }
    name="password"
    placeholder="Password"
    className="form-control"
    value={user.password}
    onChange={handleChange}
    required
  />

  <button
    type="button"
    className="btn btn-outline-secondary"
    onClick={() =>
      setShowPassword(
        !showPassword
      )
    }
  >
    {showPassword
      ? "🙈"
      : "👁️"}
  </button>
</div>

        <button className="btn btn-primary">
          Login
        </button>
        <p className="text-center mt-3 mb-0">
  Don't have an account?{" "}
  <Link to="/register">
    Register
  </Link>
</p>
      </form>
    </div>
  );
}

export default Login;