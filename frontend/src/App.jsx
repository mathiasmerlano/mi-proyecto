import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Index from "./pages/index";
import Nosotros from "./pages/nosotros";
import Contacto from "./pages/contacto";
import Admin from "./pages/Admin";
import Empleado from "./pages/Empleado";
import Cliente from "./pages/Cliente";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/empleado" element={<Empleado />} />
        <Route path="/cliente" element={<Cliente />} />
        <Route
          path="*"
          element={
            <div className="container text-center my-5">
              <h1>404</h1>
              <p>La página que buscas no existe.</p>
            </div>
          }
        />
      </Routes>
      <Footer />
    </>
  );
};

export default App;