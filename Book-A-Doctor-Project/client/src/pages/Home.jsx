import { Link } from "react-router-dom";
import doctorTeam from "../assets/doctor-team.png";

function Home() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container">
          <Link
            className="navbar-brand fw-bold"
            to="/"
          >
            🩺 Book A Doctor
          </Link>

          <div className="ms-auto">
            <Link
              to="/login"
              className="btn btn-primary me-2"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="btn btn-success"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container">
        <div className="row align-items-center min-vh-75">
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="display-5 fw-bold">
            Effortlessly Book Trusted Doctors Online
            </h1>

            <p className="lead mt-4">
              Book appointments with trusted
              doctors quickly and easily.
            </p>

            <div className="mt-4">
              <Link
                to="/register"
                className="btn btn-success btn-lg me-3"
              >
                Get Started
              </Link>

              <Link
                to="/login"
                className="btn btn-outline-primary btn-lg"
              >
                Login
              </Link>
            </div>
          </div>

          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <img
  src={doctorTeam}
  alt="Doctors"
  className="img-fluid rounded-4 shadow"
  style={{
    maxHeight: "450px",
    width: "100%",
    objectFit: "cover",
  }}
/>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-light text-center py-4 shadow-sm">
        <h5>🩺 Book A Doctor</h5>

        <p className="mb-0">
          © 2026 All Rights Reserved
        </p>
      </footer>
    </>
  );
}

export default Home;