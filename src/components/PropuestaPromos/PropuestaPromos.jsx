import React from "react";
import { PROPUESTA_VALOR, PROMOS_SEMANALES } from "../../data/infoData";
import "./PropuestaPromos.css";

const PropuestaPromos = () => {
  return (
    <section
      className="pp-section"
      aria-label="Propuesta de valor y promociones de Estación 713"
    >
      <div className="pp-container">
        {/* BLOQUE 1: ¿POR QUÉ VENIR A 713? */}
        <div className="pp-block">
          <header className="pp-header">
            <span className="pp-kicker">La experiencia 713</span>
            <h2 className="pp-title">¿Por qué venir a 713?</h2>
          </header>

          <div className="pp-value-compact">
            {PROPUESTA_VALOR.map((item) => (
              <div key={item.id} className="pp-value-item">
                <h3 className="pp-item-title">{item.titulo}</h3>
                <p className="pp-item-desc">{item.descripcion}</p>
              </div>
            ))}
          </div>
        </div>

        {/* BLOQUE 2: PROMOCIONES SEMANALES */}
        <div id="promos" className="pp-block pp-promos-block">
          <header className="pp-header">
            <span className="pp-kicker">Aprovechá la semana</span>
            <h2 className="pp-title">Promociones Semanales</h2>
          </header>

          <div className="pp-promos-grid">
            {PROMOS_SEMANALES.map((promo) => (
              <article
                key={promo.id}
                className={`pp-promo-card ${promo.destacado ? "is-featured" : ""}`}
              >
                <span className="pp-promo-badge">{promo.badge}</span>
                <h3 className="pp-promo-title">{promo.titulo}</h3>
                <p className="pp-promo-desc">{promo.descripcion}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropuestaPromos;