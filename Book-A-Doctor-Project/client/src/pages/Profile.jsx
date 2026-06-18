function Profile() {
  const user = JSON.parse(
    localStorage.getItem("userData")
  );

  return (
    <div className="container mt-5">
      <div
        className="card shadow-sm border-0 p-4"
        style={{
          maxWidth: "700px",
          margin: "auto",
          borderLeft:
            "5px solid #0d6efd",
        }}
      >
        <h2 className="fw-bold text-primary mb-4">
          👤 My Profile
        </h2>

        <div className="row mb-3">
          <div className="col-md-4">
            <strong>Name</strong>
          </div>

          <div className="col-md-8">
            {user?.fullName}
          </div>
        </div>

        <hr />

        <div className="row mb-3">
          <div className="col-md-4">
            <strong>Email</strong>
          </div>

          <div className="col-md-8">
            {user?.email}
          </div>
        </div>

        <hr />

        <div className="row mb-3">
          <div className="col-md-4">
            <strong>Phone</strong>
          </div>

          <div className="col-md-8">
            {user?.phone}
          </div>
        </div>

        <hr />

        <div className="row mb-3">
          <div className="col-md-4">
            <strong>Role</strong>
          </div>

          <div className="col-md-8">
            <span className="badge bg-primary">
              {user?.type}
            </span>
          </div>
        </div>

        <hr />

        <div className="row">
          <div className="col-md-4">
            <strong>Status</strong>
          </div>

          <div className="col-md-8">
            {user?.isdoctor ? (
              <span className="badge bg-success">
                Approved Doctor
              </span>
            ) : (
              <span className="badge bg-secondary">
                User
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;