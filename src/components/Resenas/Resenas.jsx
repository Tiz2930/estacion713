import React from "react";
import { RESENAS_DATA } from "../../data/infoData";
import "./Resenas.css";

const obtenerIniciales = (nombre) => {
  if (!nombre || nombre.startsWith("[COMPLETAR")) return "G";
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase())
    .join("");
};

const Resenas = () => {
  return (
    <section className="resenas-section" aria-label="Reseñas de clientes">
      <div className="resenas-container">
        <header className="resenas-header">
          <div className="resenas-rating-box">
            <span className="resenas-stars" aria-hidden="true">
              ★★★★★
            </span>
            <strong className="resenas-score">{RESENAS_DATA.rating}</strong>
          </div>
          <p className="resenas-total">{RESENAS_DATA.totalTexto}</p>
        </header>

        <div className="resenas-grid">
          {RESENAS_DATA.items.map((resena) => {
            const tieneImagen =
              resena.avatar && !resena.avatar.startsWith("[COMPLETAR");

            return (
              <blockquote key={resena.id} className="resena-card">
                <p className="resena-text">"{resena.texto}"</p>

                <footer className="resena-footer">
                  {tieneImagen ? (
                    <img
                      src={resena.avatar}
                      alt={resena.name}
                      className="resena-avatar"
                      loading="lazy"
                    />
                  ) : (
                    <span className="resena-avatar-fallback" aria-hidden="true">
                      {obtenerIniciales(resena.name)}
                    </span>
                  )}

                  <div className="resena-author-info">
                    <cite className="resena-author-name">{resena.name}</cite>
                    <span className="resena-source">Reseña en Google</span>
                  </div>
                </footer>
              </blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Resenas;