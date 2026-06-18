import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

function Register() {
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    type: "user",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };
  const [showPassword, setShowPassword] =
  useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8000/api/user/register",
        user
      );

      toast.success(res.data.message);

      setUser({
        fullName: "",
        email: "",
        password: "",
        phone: "",
        type: "user",
      });
    } catch (error) {
      toast.error("Registration Failed");
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold">	Register</h2>

        <p className="text-muted">
          Please fill in the details to create an account.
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
          type="text"
          name="fullName"
          placeholder="Full Name"
          className="form-control mb-3"
          value={user.fullName}
          onChange={handleChange}
          required
        />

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

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className="form-control mb-3"
          value={user.phone}
          onChange={handleChange}
        />

        <select
          name="type"
          className="form-control mb-3"
          value={user.type}
          onChange={handleChange}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button className="btn btn-success">
          Register
        </button>
        <p className="text-center mt-3 mb-0">
  Already have an account?{" "}
  <Link to="/login">
    Login
  </Link>
</p>
      </form>
    </div>
  );
}

export default Register;