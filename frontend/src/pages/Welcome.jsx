import React, { useState } from "react";
import "../styles.css";
import {
  FaSearch,
  FaClipboardCheck,
  FaUserCheck,
  FaTools,
  FaCalendarCheck,
  FaRegStar,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useUser from "../hooks/useUser";

function Welcome() {
  const [view, setView] = useState("cliente");
  const navigate = useNavigate();
  const { user } = useUser();

  // ✅ Redirección inteligente del botón CTA
  const handleComenzar = () => {
    if (!user) {
      navigate("/login"); // si no hay usuario → login
    } else if (user.rol === "profesional") {
      navigate("/perfil"); // si es profesional → su perfil
    } else {
      navigate("/servicios"); // si es cliente → lista de servicios
    }
  };

  return (
    <div className="welcome-page">
      {/* ===== HERO PRINCIPAL ===== */}
      <section className="hero-section">
        <div className="hero-content center">
          <h1>
            <span className="highlight-celeste">Conectá</span> con quienes te ayudan a
            resolver tu día a día
          </h1>
          <p>
            Encontrá profesionales, contratá servicios y resolvé lo que necesitás
            desde una sola app. Simple, rápido y confiable.
          </p>
        </div>

        {/* Botones para alternar vistas */}
        <div className="role-toggle">
          <button
            className={view === "cliente" ? "active" : ""}
            onClick={() => setView("cliente")}
          >
            Soy cliente
          </button>
          <button
            className={view === "profesional" ? "active" : ""}
            onClick={() => setView("profesional")}
          >
            Soy profesional
          </button>
        </div>
      </section>

      {/* ===== SECCIÓN INFORMACIÓN ===== */}
      {view === "cliente" ? (
        <section className="info-section">
          <h2>¿Cómo funciona Orby?</h2>
          <div className="info-grid three-columns">
            <div className="info-item">
              <FaSearch className="info-icon" />
              <h3>Explorá</h3>
              <p>
                Buscá el servicio que necesitás entre cientos de categorías y
                prestadores verificados.
              </p>
            </div>
            <div className="info-item">
              <FaClipboardCheck className="info-icon" />
              <h3>Elegí</h3>
              <p>
                Compará opciones, mirá reseñas reales y seleccioná al prestador
                ideal para vos.
              </p>
            </div>
            <div className="info-item">
              <FaCalendarCheck className="info-icon" />
              <h3>Agendá</h3>
              <p>
                Coordiná día y horario directamente desde la app, sin mensajes
                ni complicaciones.
              </p>
            </div>
          </div>
        </section>
      ) : (
        <section className="info-section">
          <h2>Creá tu perfil profesional</h2>
          <div className="info-grid three-columns">
            <div className="info-item">
              <FaUserCheck className="info-icon" />
              <h3>Registrate</h3>
              <p>
                Cargá tus datos, elegí tus categorías y creá tu perfil para
                mostrar tus servicios.
              </p>
            </div>
            <div className="info-item">
              <FaTools className="info-icon" />
              <h3>Publicá tus servicios</h3>
              <p>
                Describí lo que ofrecés, agregá precios y horarios disponibles,
                y empezá a recibir solicitudes.
              </p>
            </div>
            <div className="info-item">
              <FaRegStar className="info-icon" />
              <h3>Construí tu reputación</h3>
              <p>
                Recibí reseñas, destacate con buenas calificaciones y convertite
                en un profesional recomendado.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ===== SECCIÓN FINAL ===== */}
      <section className="cta-section wider">
        <h2>Unite a la comunidad Orby</h2>
        <p>
          Miles de personas ya resuelven su día a día con Orby. Sumate y hacé que
          tu experiencia sea más simple, segura y cercana.
        </p>
        <button className="cta-btn" onClick={handleComenzar}>
          Comenzar ahora
        </button>
      </section>
    </div>
  );
}

export default Welcome;
