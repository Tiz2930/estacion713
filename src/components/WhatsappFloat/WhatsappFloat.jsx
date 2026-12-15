import React from "react";
import "./WhatsappFloat.css";

const WhatsappFloat = () => {
  const telefono = "5492284232233";
  const mensaje =
    "Hola! Vengo de la web de Estación 713. Quisiera consultar por mesas, birras o delivery.";
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar a Estación 713 por WhatsApp"
      className="whatsapp-float"
    >
      <span aria-hidden="true" className="whatsapp-float__pulse" />
      <i className="bi bi-whatsapp whatsapp-float__icon" />
    </a>
  );
};

export default WhatsappFloat;