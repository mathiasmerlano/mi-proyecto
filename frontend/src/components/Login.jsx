import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = "http://127.0.0.1:8000";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const validateEmail = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "El correo electrónico es obligatorio.";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      return "Ingresa un correo electrónico válido.";
    }
    return "";
  };

  const validatePassword = (value) => {
    if (!value) return "La contraseña es obligatoria.";
    if (value.length < 8) return "Debe tener al menos 8 caracteres.";
    if (!/[A-Z]/.test(value)) return "Debe incluir al menos una mayúscula.";
    if (!/[0-9]/.test(value)) return "Debe incluir al menos un número.";
    return "";
  };

  const errors = {
    email: validateEmail(formData.email),
    password: validatePassword(formData.password),
  };

  const isFormValid = !errors.email && !errors.password;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if ((name === "email" || name === "password") && !touched[name]) {
      setTouched((prev) => ({ ...prev, [name]: true }));
    }

    setStatusMessage("");
    setErrorMessage("");
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    if (name === "email" || name === "password") {
      setTouched((prev) => ({ ...prev, [name]: true }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    setStatusMessage("");
    setErrorMessage("");

    if (!isFormValid) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.detail || "Correo o contraseña incorrectos.");
        return;
      }

      const storage = formData.remember ? localStorage : sessionStorage;
      storage.setItem("user", JSON.stringify(data.user));

      const role = data.user?.role;
      setStatusMessage(
        `Bienvenido (${role || "usuario"}). Redirigiendo...`
      );

      // Ajusta las rutas según las páginas que tengas en frontend/src/pages/
      let targetRoute = "/";
      if (role === "admin") {
        targetRoute = "/admin";
      } else if (role === "empleado") {
        targetRoute = "/empleado";
      }

      setTimeout(() => {
        navigate(targetRoute);
      }, 800);
    } catch {
      setErrorMessage(
        "No se pudo conectar con el servidor. Verifica que Uvicorn esté corriendo en el puerto 8000."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFieldClass = (field) => {
    if (!touched[field]) return "form-control";
    return errors[field] ? "form-control is-invalid" : "form-control is-valid";
  };

  return (
    <section className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5">
          <div
            className="card border-0 shadow-sm bg-white p-4 p-md-5"
            style={{ borderRadius: "15px" }}
          >
            <div className="text-center mb-4">
              <span className="badge bg-primary bg-opacity-10 text-primary mb-2 px-3 py-2 rounded-pill">
                Mi Empresa
              </span>
              <h2 className="fw-bold mb-1">Iniciar sesión</h2>
              <p className="text-muted mb-0">
                Accede a tu cuenta para continuar
              </p>
            </div>

            {errorMessage && (
              <div className="alert alert-danger py-2" role="alert">
                {errorMessage}
              </div>
            )}

            {statusMessage && (
              <div className="alert alert-success py-2" role="alert">
                {statusMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={getFieldClass("email")}
                  placeholder="correo@ejemplo.com"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete="email"
                />
                {touched.email && errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
                {touched.email && !errors.email && (
                  <div className="valid-feedback">Correo válido.</div>
                )}
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label fw-semibold">
                  Contraseña
                </label>
                <div className="input-group has-validation">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    className={getFieldClass("password")}
                    placeholder="Mín. 8 caracteres, 1 mayúscula y 1 número"
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? "Ocultar" : "Mostrar"}
                  </button>
                  {touched.password && errors.password && (
                    <div className="invalid-feedback">{errors.password}</div>
                  )}
                  {touched.password && !errors.password && (
                    <div className="valid-feedback">Contraseña válida.</div>
                  )}
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input
                    id="remember"
                    name="remember"
                    type="checkbox"
                    className="form-check-input"
                    checked={formData.remember}
                    onChange={handleChange}
                  />
                  <label htmlFor="remember" className="form-check-label">
                    Recordarme
                  </label>
                </div>
                <Link to="/contacto" className="text-decoration-none small">
                  ¿Necesitas ayuda?
                </Link>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 py-2 fw-bold"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;