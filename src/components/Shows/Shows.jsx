import React from "react";
import { SHOWS_DATA } from "../../data/showsData";
import { DATOS_LOCAL } from "../../data/infoData";
import "./Shows.css";

const Shows = () => {
    return (
        <section id="shows" className="shows-section" aria-labelledby="shows-title">
            <div className="shows-container">
                <header className="shows-header">
                    <span className="shows-kicker">Agenda de Eventos</span>
                    <h2 id="shows-title" className="shows-title">
                        Música en vivo, DJs y noches temáticas
                    </h2>
                    <p className="shows-subtitle">
                        Viernes y sábados el escenario de Alsina 2570 se prende con bandas de
                        Olavarría y la región, generalmente con entrada libre.
                    </p>
                </header>

                <div className="shows-grid">
                    {SHOWS_DATA.map((show) => (
                        <article
                            key={show.id}
                            className={`show-card ${show.destacado ? "is-featured" : ""}`}
                        >
                            <div className="show-media">
                                <img
                                    src={show.imagen}
                                    alt={show.titulo}
                                    className="show-img"
                                    loading="lazy"
                                />
                                <div className="show-media-overlay">
                                    <span className="show-tag">{show.estilo}</span>
                                    {show.destacado && (
                                        <span className="show-featured-pill">Fecha destacada</span>
                                    )}
                                </div>
                            </div>

                            <div className="show-body">
                                <div className="show-datetime">
                                    <i className="bi bi-calendar-event" aria-hidden="true"></i>
                                    <span>{show.fecha}</span>
                                    <span className="show-dot" aria-hidden="true">
                                        •
                                    </span>
                                    <span>{show.hora}</span>
                                </div>

                                <h3 className="show-title">{show.titulo}</h3>
                                <p className="show-desc">{show.descripcion}</p>

                                <div className="show-card-footer">
                                    <a href="#reservas" className="show-btn">
                                        <span>Asegurar lugar</span>
                                        <i className="bi bi-arrow-right" aria-hidden="true"></i>
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="shows-ig-cta">
                    <p className="shows-ig-text">
                        <strong>¿Querés saber quién toca este finde?</strong> Mirá las
                        novedades semanales y reservá mesa cerca del escenario.
                    </p>
                    <a
                        href={DATOS_LOCAL.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shows-ig-btn"
                    >
                        <i className="bi bi-instagram" aria-hidden="true"></i>
                        <span>Ver grilla en {DATOS_LOCAL.instagram}</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Shows;