import React from "react";
import { Link } from "react-router-dom";
import Cervezas from "../../assets/cervezas-hero.png";
import "./Hero.css";

const Hero = () => {
    return (
        <section id="inicio" className="hero">
            <div className="hero-text">
                <p className="hero-eyebrow">
                    <span className="eyebrow-line" aria-hidden="true"></span>
                    ESTACIÓN 713 • OLAVARRÍA
                    <span className="eyebrow-line" aria-hidden="true"></span>
                </p>

                <h1>
                    <span className="hero-title-light">BIRRA ARTESANAL &amp;</span>
                    <span className="hero-title-accent">LA MEJOR COMIDA</span>
                    <span className="hero-title-accent">DE OLAVARRÍA.</span>
                </h1>

                <p className="hero-description">
                    ¿Estás listo para brindar con nosotros?
                </p>

                <div className="hero-actions">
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