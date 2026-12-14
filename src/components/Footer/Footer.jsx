import React from "react";
import { DATOS_LOCAL } from "../../data/infoData";
import Logo from "../../assets/Logo.png";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src={Logo} alt="Estación 713" className="footer-logo" />
          <p className="footer-tagline">
            Cerveza artesanal, cocina de bodegón y música en vivo en Olavarría.
          </p>
        </div>

        <div className="footer-info">
          <p>
            <i className="bi bi-geo-alt" aria-hidden="true"></i>{" "}
            {DATOS_LOCAL.direccion}
          </p>
          <p>
            <i className="bi bi-whatsapp" aria-hidden="true"></i>{" "}
            Reservas y Delivery: {DATOS_LOCAL.telefonoDisplay}
          </p>
        </div>

        <div className="footer-social">
          <a
            href={DATOS_LOCAL.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Estación 713"
          >
            <i className="bi bi-instagram" aria-hidden="true"></i> {DATOS_LOCAL.instagram}
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Estación 713. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;