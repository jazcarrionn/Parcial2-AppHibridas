import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import { FaBook, FaTools, FaSpa, FaGlassCheers } from "react-icons/fa";
import useUser from "../hooks/useUser";

function Servicios() {
  const { user } = useUser();
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState("");

  // ⭐ NUEVO → guardamos ids de servicios contratados
  const [idsContratados, setIdsContratados] = useState([]);

  // =====================================================
  // CARGAR SERVICIOS GENERALES
  // =====================================================
  useEffect(() => {
    const fetchServicios = async () => {
      try {
        const res = await api.get("/servicios");
        setServicios(res.data);
      } catch (error) {
        console.error("Error al cargar servicios:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchServicios();
  }, []);

  // =====================================================
  // CARGAR SERVICIOS CONTRATADOS (solo si es cliente)
  // =====================================================
  useEffect(() => {
    const fetchContratados = async () => {
      if (!user || user.rol !== "cliente") return;

      try {
        const res = await api.get(`/usuarios/${user._id || user.id}`);
        const contratados = res.data?.serviciosContratados || [];

        // guardamos solo IDs
        setIdsContratados(contratados.map((s) => s._id));
      } catch (error) {
        console.error("Error obteniendo contratados:", error);
      }
    };

    fetchContratados();
  }, [user]);

  // =====================================================================
  // ICONOS
  // =====================================================================
  const getCategoriaIcon = (categoria) => {
    switch (categoria) {
      case "Educación y Habilidades": return <FaBook />;
      case "Hogar y Mantenimiento": return <FaTools />;
      case "Belleza y Bienestar": return <FaSpa />;
      case "Eventos y Entretenimiento": return <FaGlassCheers />;
      default: return null;
    }
  };

  // =====================================================================
  // CONTRATAR
  // =====================================================================
  const contratarServicio = async (servicioId) => {
    if (!user) {
      setMensaje("Debes iniciar sesión para contratar.");
      return;
    }

    try {
      const userId = user._id || user.id;

      await api.post(`/usuarios/${userId}/contratar/${servicioId}`);

      setIdsContratados([...idsContratados, servicioId]);

      setMensaje("✔ Servicio contratado con éxito");
      setTimeout(() => setMensaje(""), 3000);
    } catch (error) {
      console.error("Error al contratar:", error);
      setMensaje("❌ No se pudo contratar el servicio");
      setTimeout(() => setMensaje(""), 3000);
    }
  };

  // =====================================================================
  // CANCELAR CONTRATACIÓN
  // =====================================================================
  const cancelarContratacion = async (servicioId) => {
    try {
      const userId = user._id || user.id;

      await api.delete(`/usuarios/${userId}/contratar/${servicioId}`);

      setIdsContratados(idsContratados.filter((id) => id !== servicioId));

      setMensaje("Servicio cancelado");
      setTimeout(() => setMensaje(""), 3000);
    } catch (error) {
      console.error("Error al cancelar:", error);
      setMensaje("No se pudo cancelar");
      setTimeout(() => setMensaje(""), 3000);
    }
  };

  return (
    <div className="servicios-page">
      <header className="servicios-header">
        <h1>Servicios disponibles</h1>
        <p>Explorá los servicios que otros usuarios ofrecen en la comunidad.</p>
      </header>

      {mensaje && (
        <div className={`message ${mensaje.startsWith("✔") || mensaje.startsWith("🗑️") ? "success" : "error"}`}>
          {mensaje}
        </div>
      )}

      {loading ? (
        <p>Cargando servicios...</p>
      ) : servicios.length === 0 ? (
        <p>No hay servicios publicados todavía.</p>
      ) : (
        <div className="cards-container">
          {servicios.map((s) => {
            const contratado = idsContratados.includes(s._id);

            return (
              <div key={s._id} className="servicio-card">
                <h3>{s.nombre}</h3>
                <hr />
                <p className="categoria">
                  {getCategoriaIcon(s.categoria)} {s.categoria}
                </p>
                <p className="descripcion">{s.descripcion}</p>
                <p className="precio">$ {s.precioPromedio}</p>

                {/* BOTÓN CAMBIANTE */}
                {user?.rol === "cliente" && (
                  contratado ? (
                    <button
                      className="cancelar-btn"
                      onClick={() => cancelarContratacion(s._id)}
                    >
                      Cancelar
                    </button>
                  ) : (
                    <button
                      className="contratar-btn"
                      onClick={() => contratarServicio(s._id)}
                    >
                      Contratar
                    </button>
                  )
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Servicios;
