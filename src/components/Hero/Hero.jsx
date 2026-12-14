import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
    return (
        <section id="inicio" className="hero">
            <div className="hero-text">
                <p className="hero-eyebrow hero-line-in" style={{ "--delay": "0.08s" }}>
                    <span className="eyebrow-line" aria-hidden="true"></span>
                    ESTACIÓN 713 • OLAVARRÍA
                    <span className="eyebrow-line" aria-hidden="true"></span>
                </p>

                <h1>
                    <span className="hero-line-mask">
                        <span
                            className="hero-title-light hero-line-in"
                            style={{ "--delay": "0.2s" }}
                        >
                            BIRRA ARTESANAL &amp;
                        </span>
                    </span>
                    <span className="hero-line-mask">
                        <span
                            className="hero-title-accent hero-line-in"
                            style={{ "--delay": "0.34s" }}
                        >
                            LA MEJOR COMIDA
                        </span>
                    </span>
                    <span className="hero-line-mask">
                        <span
                            className="hero-title-accent hero-line-in"
                            style={{ "--delay": "0.48s" }}
                        >
                            DE OLAVARRÍA.
                        </span>
                    </span>
                </h1>

                <p className="hero-description hero-line-in" style={{ "--delay": "0.64s" }}>
                    ¿Estás listo para brindar con nosotros?
                </p>

                <div className="hero-actions hero-line-in" style={{ "--delay": "0.78s" }}>
                    <Link
                        to="/menu"
                        className="btn-primary"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    >
                        VER MENÚ
                    </Link>
                    <a
                        href="https://wa.me/5492284232233"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                    >
                        PEDIR DELIVERY
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;