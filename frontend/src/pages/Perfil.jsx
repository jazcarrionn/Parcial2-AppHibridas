import React, { useEffect, useState } from "react";
import "../styles.css";
import api from "../api/axiosInstance";
import {
  FaUserCircle,
  FaEdit,
  FaTrash,
  FaTools,
  FaBookOpen,
  FaCut,
  FaCalendarAlt,
  FaSignOutAlt
} from "react-icons/fa";
import useUser from "../hooks/useUser";
import { useNavigate } from "react-router-dom";

function Perfil() {
  const { user, logout, refreshProfile } = useUser();
  const navigate = useNavigate();

  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState("");

  const [nuevoServicio, setNuevoServicio] = useState({
    nombre: "",
    categoria: "",
    descripcion: "",
    precioPromedio: "",
  });

  const [editando, setEditando] = useState(null);
  const [confirmarEliminar, setConfirmarEliminar] = useState(null);
  const [editData, setEditData] = useState({
    nombre: "",
    categoria: "",
    descripcion: "",
    precioPromedio: "",
  });

  // ✨ Estado para editar perfil
  const [perfilEdit, setPerfilEdit] = useState({
    nombre: "",
    email: "",
    telefono: "",
  });
  const [savingPerfil, setSavingPerfil] = useState(false);

  // ==============================================================
  // CARGA SEGÚN EL ROL
  // ==============================================================
  useEffect(() => {
    if (!user) {
      setLoading(false);
      navigate("/login");
      return;
    }

    if (user.rol === "cliente") {
      fetchServiciosContratados();
    } else {
      const userId = user?._id || user?.id;
      if (userId) fetchServiciosPublicados(userId);
    }
  }, [user, navigate]);

  // Inicializar formulario de perfil cuando tengamos el user
  useEffect(() => {
    if (user) {
      setPerfilEdit({
        nombre: user.nombre || "",
        email: user.email || "",
        telefono: user.telefono || "",
      });
    }
  }, [user]);

  // ==============================================================
  // EDITAR PERFIL (nombre, email, teléfono)
  // ==============================================================
  const handlePerfilChange = (e) => {
    const { name, value } = e.target;
    setPerfilEdit((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleGuardarPerfil = async (e) => {
    e.preventDefault();
    setSavingPerfil(true);
    try {
      await api.put("/usuarios/perfil/me", perfilEdit);
      await refreshProfile();
      setMensaje("✅ Perfil actualizado correctamente");
    } catch (error) {
      console.error("Error al actualizar perfil:", error);
      setMensaje("❌ No se pudo actualizar el perfil");
    } finally {
      setSavingPerfil(false);
      setTimeout(() => setMensaje(""), 3000);
    }
  };

  // ==============================================================
  // PROFESIONAL → Servicios publicados
  // ==============================================================
  const fetchServiciosPublicados = async (userId) => {
    try {
      const res = await api.get(`/servicios?userId=${userId}`);
      setServicios(res.data || []);
    } catch (error) {
      console.error("Error al cargar servicios:", error);
    } finally {
      setLoading(false);
    }
  };

  // ==============================================================
  // CLIENTE → Servicios contratados (POPULADOS)
  // ==============================================================
  const fetchServiciosContratados = async () => {
    try {
      const userId = user?._id || user?.id;
      const res = await api.get(`/usuarios/${userId}`);

      setServicios(res.data?.serviciosContratados || []);
    } catch (error) {
      console.error("Error al obtener servicios contratados:", error);
    } finally {
      setLoading(false);
    }
  };

  // ==============================================================
  // CANCELAR CONTRATACIÓN (solo cliente)
  // ==============================================================
  const handleCancelarContratacion = async (servicioId) => {
    try {
      const userId = user?._id || user?.id;

      await api.delete(`/usuarios/${userId}/contratar/${servicioId}`);

      setServicios(servicios.filter(s => s._id !== servicioId));

      setMensaje("🗑️ Servicio cancelado correctamente");
      setTimeout(() => setMensaje(""), 3000);
    } catch (error) {
      console.error("Error al cancelar:", error);
      setMensaje("❌ No se pudo cancelar la contratación");
      setTimeout(() => setMensaje(""), 3000);
    }
  };

  // ==============================================================
  // FORMULARIO "Publicar servicio" (solo profesional)
  // ==============================================================
  const handleChange = (e) =>
    setNuevoServicio({ ...nuevoServicio, [e.target.name]: e.target.value });

  const handlePublicar = async (e) => {
    e.preventDefault();
    try {
      const userId = user?._id || user?.id;

      await api.post("/servicios", { ...nuevoServicio, userId });

      setMensaje("✅ Servicio publicado correctamente");
      setNuevoServicio({
        nombre: "",
        categoria: "",
        descripcion: "",
        precioPromedio: "",
      });

      fetchServiciosPublicados(userId);
      setTimeout(() => setMensaje(""), 3000);
    } catch (error) {
      console.error("Error al publicar servicio:", error);
      setMensaje("❌ Error al publicar el servicio");
      setTimeout(() => setMensaje(""), 3000);
    }
  };

  // ==============================================================
  // EDITAR SERVICIO
  // ==============================================================
  const handleEditar = (servicio) => {
    setEditando(servicio._id);
    setEditData({
      nombre: servicio.nombre,
      categoria: servicio.categoria,
      descripcion: servicio.descripcion,
      precioPromedio: servicio.precioPromedio,
    });
  };

  const handleGuardarEdicion = async () => {
    try {
      const res = await api.put(`/servicios/${editando}`, editData);

      setServicios(servicios.map((s) => (s._id === editando ? res.data : s)));
      setEditando(null);

      setMensaje("✅ Servicio editado correctamente");
      setTimeout(() => setMensaje(""), 3000);
    } catch (error) {
      console.error("Error al editar servicio:", error);
      setMensaje("❌ Error al editar el servicio");
      setTimeout(() => setMensaje(""), 3000);
    }
  };

  // ==============================================================
  // ELIMINAR SERVICIO (solo profesional)
  // ==============================================================
  const handleEliminar = async (id) => {
    try {
      await api.delete(`/servicios/${id}`);
      setServicios(servicios.filter((s) => s._id !== id));
      setConfirmarEliminar(null);

      setMensaje("🗑️ Servicio eliminado correctamente");
      setTimeout(() => setMensaje(""), 3000);
    } catch (error) {
      console.error("Error al eliminar servicio:", error);
      setMensaje("❌ Error al eliminar el servicio");
      setTimeout(() => setMensaje(""), 3000);
    }
  };

  if (loading) return <p className="loading-text">Cargando perfil...</p>;
  if (!user) return null;

  const userId = user?._id || user?.id;

  // ==============================================================
  // RENDER
  // ==============================================================
  return (
    <div className="perfil-contenedor">

      {/* HEADER */}
      <div className="perfil-header-box">
        <div className="perfil-avatar-grande">
          <FaUserCircle size={80} />
        </div>

        <div className="perfil-info-box">
          <h2>{user.nombre}</h2>
          <p>{user.email}</p>
          {user.telefono && <p>{user.telefono}</p>}

          <p className="perfil-rol">
            {user.rol === "profesional" ? "Prestador de servicios" : "Cliente"}
          </p>
        </div>

        <button className="logout-btn" onClick={logout}>
          <FaSignOutAlt /> Cerrar sesión
        </button>
      </div>

      {/* EDITAR PERFIL */}
      <div className="perfil-edit-box">
        <h3>Editar mis datos</h3>
        <form onSubmit={handleGuardarPerfil} className="perfil-edit-form">
          <div className="form-row">
            <label>Nombre</label>
            <input
              type="text"
              name="nombre"
              value={perfilEdit.nombre}
              onChange={handlePerfilChange}
              required
            />
          </div>

          <div className="form-row">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={perfilEdit.email}
              onChange={handlePerfilChange}
              required
            />
          </div>

          <div className="form-row">
            <label>Teléfono (opcional)</label>
            <input
              type="text"
              name="telefono"
              value={perfilEdit.telefono}
              onChange={handlePerfilChange}
            />
          </div>

          <button className="primary" type="submit" disabled={savingPerfil}>
            {savingPerfil ? "Guardando..." : "Guardar cambios"}
          </button>
        </form>
      </div>

      {/* MENSAJE */}
      {mensaje && (
        <div
          className={`message ${
            mensaje.startsWith("✅") || mensaje.startsWith("🗑️")
              ? "success fade-in"
              : "error fade-in"
          }`}
        >
          {mensaje}
        </div>
      )}

      {/* SERVICIOS */}
      <div className="perfil-servicios-box">
        <h3>
          {user.rol === "profesional"
            ? "Mis servicios publicados"
            : "Servicios contratados"}
        </h3>

        {servicios.length === 0 ? (
          <div className="estado-vacio">
            <h4>No hay servicios aún</h4>
            <p>Aquí se mostrarán cuando los contrates.</p>
          </div>
        ) : (
          <div className="perfil-servicios-grid">
            {servicios
              .filter((s) => s && s._id)
              .map((servicio) => {
                let iconCategoria = null;
                if (servicio.categoria?.includes("Educación"))
                  iconCategoria = <FaBookOpen />;
                else if (servicio.categoria?.includes("Hogar"))
                  iconCategoria = <FaTools />;
                else if (servicio.categoria?.includes("Belleza"))
                  iconCategoria = <FaCut />;
                else if (servicio.categoria?.includes("Evento"))
                  iconCategoria = <FaCalendarAlt />;

                // CLIENTE → Tarjeta moderna
                if (user.rol === "cliente") {
                  return (
                    <div className="servicio-contratado-card" key={servicio._id}>
                      <div className="servicio-contratado-header">
                        {iconCategoria}
                        <span className="servicio-contratado-nombre">
                          {servicio.nombre}
                        </span>
                      </div>

                      <p className="servicio-contratado-descripcion">
                        {servicio.descripcion}
                      </p>

                      <div className="servicio-contratado-footer">
                        <p className="precio">${servicio.precioPromedio}</p>

                        <button
                          className="cancelar-btn"
                          onClick={() => handleCancelarContratacion(servicio._id)}
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  );
                }

                // PROFESIONAL → tarjeta original
                return (
                  <div className="perfil-servicio-card" key={servicio._id}>
                    <h4>{servicio.nombre}</h4>

                    <p className="categoria">
                      {iconCategoria}
                      <span>{servicio.categoria}</span>
                    </p>

                    <p className="descripcion">{servicio.descripcion}</p>

                    <div className="perfil-servicio-footer">
                      <div className="perfil-servicio-actions">
                        <button
                          className="edit-btn"
                          title="Editar"
                          onClick={() => handleEditar(servicio)}
                        >
                          <FaEdit />
                        </button>

                        <button
                          className="delete-btn"
                          title="Eliminar"
                          onClick={() => setConfirmarEliminar(servicio)}
                        >
                          <FaTrash />
                        </button>
                      </div>

                      <p className="precio">${servicio.precioPromedio}</p>
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>

      {/* FORMULARIO PUBLICAR SERVICIO */}
      {user.rol === "profesional" && (
        <div className="publicar-servicio-box">
          <h3>Publicar nuevo servicio</h3>
          <form onSubmit={handlePublicar}>
            <input
              name="nombre"
              placeholder="Nombre del servicio"
              value={nuevoServicio.nombre}
              onChange={handleChange}
              required
            />
            <select
              name="categoria"
              value={nuevoServicio.categoria}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar categoría</option>
              <option>Educación y Habilidades</option>
              <option>Hogar y Mantenimiento</option>
              <option>Belleza y Bienestar</option>
              <option>Eventos y Entretenimiento</option>
            </select>
            <textarea
              name="descripcion"
              placeholder="Descripción breve"
              value={nuevoServicio.descripcion}
              onChange={handleChange}
              required
            />
            <input
              name="precioPromedio"
              type="number"
              placeholder="Precio promedio"
              value={nuevoServicio.precioPromedio}
              onChange={handleChange}
              required
            />
            <button className="primary">Publicar</button>
          </form>
        </div>
      )}

      {/* MODAL EDITAR */}
      {editando && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Editar servicio</h3>
            <input
              name="nombre"
              value={editData.nombre}
              onChange={(e) =>
                setEditData({ ...editData, nombre: e.target.value })
              }
            />
            <select
              name="categoria"
              value={editData.categoria}
              onChange={(e) =>
                setEditData({ ...editData, categoria: e.target.value })
              }
            >
              <option>Educación y Habilidades</option>
              <option>Hogar y Mantenimiento</option>
              <option>Belleza y Bienestar</option>
              <option>Eventos y Entretenimiento</option>
            </select>
            <textarea
              name="descripcion"
              value={editData.descripcion}
              onChange={(e) =>
                setEditData({ ...editData, descripcion: e.target.value })
              }
            />
            <input
              name="precioPromedio"
              type="number"
              value={editData.precioPromedio}
              onChange={(e) =>
                setEditData({ ...editData, precioPromedio: e.target.value })
              }
            />

            <div className="modal-buttons">
              <button onClick={handleGuardarEdicion} className="primary">
                Guardar cambios
              </button>
              <button onClick={() => setEditando(null)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL ELIMINAR */}
      {confirmarEliminar && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>
              ¿Seguro que querés eliminar{" "}
              <strong>{confirmarEliminar.nombre}</strong>?
            </h3>

            <div className="modal-buttons">
              <button
                onClick={() => handleEliminar(confirmarEliminar._id)}
                className="delete-btn"
              >
                Sí, eliminar
              </button>

              <button onClick={() => setConfirmarEliminar(null)}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Perfil;
