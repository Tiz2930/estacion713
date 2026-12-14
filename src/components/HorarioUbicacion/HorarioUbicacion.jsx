import React from "react";
import { DATOS_LOCAL } from "../../data/infoData";
import "./HorarioUbicacion.css";

const HorariosUbicacion = () => {
    const horarios = Array.isArray(DATOS_LOCAL?.horarios) ? DATOS_LOCAL.horarios : [];

    return (
        <section id="hora-ubi" className="hu-section" aria-labelledby="hu-title">
            <div className="hu-container">
                <header className="hu-header">
                    <span className="hu-kicker">Información Útil</span>
                    <h2 id="hu-title" className="hu-title">
                        Horarios y ubicación
                    </h2>
                    <p className="hu-subtitle">{DATOS_LOCAL?.direccion}</p>
                </header>

                <div className="hu-grid">
                    <div className="hu-card">
                        <div className="hu-card-head">
                            <i className="bi bi-clock hu-icon" aria-hidden="true"></i>
                            <h3 className="hu-card-title">Horarios de Atención</h3>
                        </div>

                        <ul className="hu-hours-list">
                            {horarios.map((item) => (
                                <li
                                    key={item.id}
                                    className={`hu-hour-row ${item.cerrado ? "is-closed" : ""}`}
                                >
                                    <span className="hu-days">{item.dias}</span>
                                    <span className="hu-time">{item.rango || item.horario}</span>
                                </li>
                            ))}
                        </ul>

                        {DATOS_LOCAL?.pagos && (
                            <div className="hu-extra-info">
                                <div className="hu-info-block">
                                    <span className="hu-label">
                                        <i className="bi bi-credit-card" aria-hidden="true"></i>
                                        <span>Medios de Pago</span>
                                    </span>
                                    <p className="hu-info-value">{DATOS_LOCAL.pagos}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="hu-card">
                        <div className="hu-card-head">
                            <i className="bi bi-geo-alt hu-icon" aria-hidden="true"></i>
                            <h3 className="hu-card-title">Cómo llegar</h3>
                        </div>

                        <div className="hu-address-box">
                            <strong className="hu-street">Alsina 2570</strong>
                            <span className="hu-city">
                                B7400 Olavarría, Provincia de Buenos Aires
                            </span>
                        </div>

                        <div className="hu-map-wrap hu-map-tall">
                            <iframe
                                title="Mapa de Estación 713 en Alsina 2570"
                                src="https://www.google.com/maps?q=Alsina%202570%2C%20Olavarr%C3%ADa%2C%20Buenos%20Aires&output=embed"
                                className="hu-map"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>

                        <div className="hu-actions">
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Alsina+2570+Olavarria+Buenos+Aires"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hu-btn"
                            >
                                <span>Abrir en Google Maps</span>
                                <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HorariosUbicacion;