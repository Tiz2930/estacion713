import Default from "../assets/avatar/default.webp";
import DI3ZZQA from "../assets/avatar/DI3ZZQA.png";

export const PROPUESTA_VALOR = [
  {
    id: "birra-cocteleria",
    titulo: "Birra tirada y tragos",
    descripcion:
      "Canillas bien frías, vermú, Americano Citrus Tonic tirado y opciones sin alcohol.",
  },
  {
    id: "cocina-inclusiva",
    titulo: "Cocina para todos",
    descripcion:
      "Clásicos abundantes con opciones sin TACC, sin harinas y veganas.",
  },
  {
    id: "patio-salon",
    titulo: "Deck y hogar a leña",
    descripcion:
      "Patio al aire libre, salón cálido con hogar, juegos y buena música.",
  },
  {
    id: "escenario-vivo",
    titulo: "Fines de semana en vivo",
    descripcion:
      "Bandas locales, DJs, noches temáticas y catas cerveceras.",
  },
];

export const PROMOS_SEMANALES = [
  {
    id: "happy-hour",
    badge: "19:00 a 21:00 · Todos los días",
    titulo: "2x1 en Birra Tirada",
    descripcion: "Llevando una porción de papas fritas.",
    destacado: true,
  },
  {
    id: "pizza-libre",
    badge: "Mié y Jue · $17.000",
    titulo: "Pizza Libre al Molde",
    descripcion: "Incluye 1 pinta de birra, gaseosa o vermú.",
    destacado: true,
  },
  {
    id: "domingos-bodegon",
    badge: "Domingos",
    titulo: "Domingos de Bodegón",
    descripcion: "Platos caseros como el pastel de papa para cerrar la semana.",
    destacado: false,
  },
];

export const RESENAS_DATA = {
  rating: "4.8 / 5",
  totalTexto: "Basado en más de 320 reseñas en Google",
  items: [
    {
      id: "res-1",
      name: "Carlos Villota",
      avatar: Default,
      texto:
        "Tremendo lugar. Papas y hamburguesas caseras 100%. Comida elaborada, muy buen sabor y el servicio excelente, los chicos muy amables. Tiempo de servicio impecable. Buena música, recomendada 200%.",
    },
    {
      id: "res-2",
      name: "Carolina Guntren",
      avatar: Default,
      texto:
        "El lugar está muy bueno. La atención es excelente y la comida se vende rápida. Riquísimo todo. Mucha variedad SIN TACC. ¡La cerveza es excelente! Somos de Mar del Plata y vamos a volver!!🙌.",
    },
    {
      id: "res-3",
      name: "DI3ZZ QA",
      avatar: DI3ZZQA,
      texto:
        "No conocía este lugar, pero la verdad quede sorprendido por la ambientacion de lugar, la buena comida, la buena musica, bandas en vivo y muy buen servicio, recomendable",
    },
  ],
};

export const DATOS_LOCAL = {
  direccion: "Alsina 2570, B7400 Olavarría, Provincia de Buenos Aires",
  telefonoDisplay: "2284-232233",
  whatsapp: "2284232233",
  instagram: "@estacion713",
  instagramUrl: "https://www.instagram.com/estacion713/",
  horarios: [
    { id: "mie-jue", dias: "Miércoles y Jueves", rango: "19:00 a 02:30 hs", cerrado: false },
    { id: "vie-sab", dias: "Viernes y Sábados", rango: "19:00 a 04:00 hs", cerrado: false },
    { id: "dom", dias: "Domingos", rango: "19:00 a 01:30 hs", cerrado: false },
    { id: "lun-mar", dias: "Lunes y Martes", rango: "Cerrado", cerrado: true },
  ],
  pagos: "Efectivo, tarjetas de débito/crédito, transferencias y pagos QR / NFC.",
  servicios: [
    "Salón climatizado y hogar a leña",
    "Patio / deck al aire libre",
    "Takeout y delivery",
    "Sillas altas para niños",
    "Estacionamiento gratuito en la calle / alrededores",
  ],
  accesibilidad: "Ingreso con escalón, sin acceso adaptado para silla de ruedas.",
};