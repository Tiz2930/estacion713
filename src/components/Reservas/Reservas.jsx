import React, { useState } from "react";
import "./Reservas.css";

const WHATSAPP_NUMBER = "2284232233";

const HORARIOS_DISPONIBLES = [
  "19:30 hs",
  "20:30 hs",
  "21:30 hs",
  "22:30 hs",
];

const Reservas = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    personas: "4",
    dia: "",
    hora: "21:30 hs",
    sector: "Salón / Interior",
    notas: "",
  });

  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (enviado) setEnviado(false);
  };

  const construirMensajeWhatsApp = () => {
    const lineas = [
      "Hola Estación 713! Quería consultar / reservar mesa:",
      `• Nombre: ${formData.nombre.trim() || "Sin especificar"}`,
      `• Personas: ${formData.personas}`,
      formData.dia ? `• Día: ${formData.dia}` : "• Día: A confirmar",
      `• Horario: ${formData.hora}`,
      `• Sector: ${formData.sector}`,
      formData.notas.trim() ? `• Notas: ${formData.notas.trim()}` : null,
    ].filter(Boolean);

    return encodeURIComponent(lineas.join("\n"));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${construirMensajeWhatsApp()}`;
    setEnviado(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="reservas"
      className="res-section"
      aria-labelledby="res-title"
    >
      <div className="res-container">
        <header className="res-header">
          <span className="res-kicker">Tu lugar en la barra o mesa</span>
          <h2 id="res-title" className="res-title">Reservas</h2>
          <p className="res-subtitle">
            Reservá tu mesa en Alsina 2570, Olavarría (miércoles a domingo desde las 19:00 hs).
          </p>
        </header>

        <div className="res-layout">
          {/* Información rápida */}
          <aside className="res-info-card">
            <h3 className="res-info-title">Cómo reservar</h3>
            <p className="res-info-text">
              Completá los datos y te llevamos directo a WhatsApp con el mensaje armado para confirmar disponibilidad.
            </p>

            <ul className="res-perks">
              <li>
                <i className="bi bi-check2-circle" aria-hidden="true"></i>
                <span>Abierto de miércoles a domingo desde las 19:00 hs.</span>
              </li>
              <li>
                <i className="bi bi-check2-circle" aria-hidden="true"></i>
                <span>Ideal para grupos, cumpleaños o noches de pizza libre.</span>
              </li>
              <li>
                <i className="bi bi-check2-circle" aria-hidden="true"></i>
                <span>Consultas directas al WhatsApp del local.</span>
              </li>
            </ul>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="res-wa-direct"
            >
              <i className="bi bi-whatsapp" aria-hidden="true"></i>
              <span>Escribir directo por WhatsApp</span>
            </a>
          </aside>

          {/* Formulario de reserva */}
          <form className="res-form" onSubmit={handleSubmit}>
            <div className="res-row">
              <div className="res-field">
                <label htmlFor="res-nombre" className="res-label">
                  Nombre y apellido
                </label>
                <input
                  id="res-nombre"
                  name="nombre"
                  type="text"
                  required
                  placeholder="Ej: Martín Gómez"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="res-input"
                />
              </div>

              <div className="res-field">
                <label htmlFor="res-personas" className="res-label">
                  Cantidad de personas
                </label>
                <select
                  id="res-personas"
                  name="personas"
                  value={formData.personas}
                  onChange={handleChange}
                  className="res-select"
                >
                  <option value="2">2 personas</option>
                  <option value="3">3 personas</option>
                  <option value="4">4 personas</option>
                  <option value="5">5 personas</option>
                  <option value="6">6 personas</option>
                  <option value="8+">8 o más personas</option>
                </select>
              </div>
            </div>

            <div className="res-row">
              <div className="res-field">
                <label htmlFor="res-dia" className="res-label">
                  Día estimado
                </label>
                <input
                  id="res-dia"
                  name="dia"
                  type="date"
                  value={formData.dia}
                  onChange={handleChange}
                  className="res-input"
                />
              </div>

              <div className="res-field">
                <label htmlFor="res-hora" className="res-label">
                  Horario
                </label>
                <select
                  id="res-hora"
                  name="hora"
                  value={formData.hora}
                  onChange={handleChange}
                  className="res-select"
                >
                  {HORARIOS_DISPONIBLES.map((hora) => (
                    <option key={hora} value={hora}>
                      {hora}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="res-field">
              <label htmlFor="res-sector" className="res-label">
                Preferencia de lugar
              </label>
              <select
                id="res-sector"
                name="sector"
                value={formData.sector}
                onChange={handleChange}
                className="res-select"
              >
                <option value="Salón / Interior">Salón / Interior</option>
                <option value="Patio / Exterior">Patio / Exterior</option>
                <option value="Cerca de los shows">Cerca de los shows</option>
                <option value="Indistinto">Indistinto</option>
              </select>
            </div>

            <div className="res-field">
              <label htmlFor="res-notas" className="res-label">
                Comentarios o aclaraciones (opcional)
              </label>
              <textarea
                id="res-notas"
                name="notas"
                rows="3"
                placeholder="Ej: somos celíacos / vegetariano, festejo de cumple..."
                value={formData.notas}
                onChange={handleChange}
                className="res-textarea"
              />
            </div>

            <button type="submit" className="res-submit-btn">
              <i className="bi bi-send" aria-hidden="true"></i>
              <span>Enviar reserva por WhatsApp</span>
            </button>

            {enviado && (
              <p className="res-feedback" role="status">
                Listo: preparamos tu mensaje para WhatsApp. Si no se abrió una pestaña nueva, tocá el botón de WhatsApp directo.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Reservas;