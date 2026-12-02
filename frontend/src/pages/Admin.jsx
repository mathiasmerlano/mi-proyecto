import { useNavigate } from "react-router-dom";

const Admin = () => {
  const navigate = useNavigate();
  const rawUser =
    localStorage.getItem("user") || sessionStorage.getItem("user");
  const user = rawUser ? JSON.parse(rawUser) : null;

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <section className="container my-5">
      <div className="card border-0 shadow-sm p-4" style={{ borderRadius: "15px" }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <span className="badge bg-danger bg-opacity-10 text-danger mb-2">
              Rol: Admin
            </span>
            <h2 className="fw-bold mb-0">Panel de Administración</h2>
          </div>
          <button className="btn btn-outline-secondary" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
        <p className="text-muted mb-0">
          Sesión activa: <strong>{user?.email || "Administrador"}</strong>
        </p>
      </div>
    </section>
  );
};

export default Admin;