export const HORARIOS_DATA = [
  { id: "lun-mar", dias: "Lunes y martes", horario: "Cerrado", cerrado: true },
  { id: "mie-jue", dias: "Miércoles y jueves", horario: "Desde las 19:00 hs", cerrado: false },
  { id: "vie-sab", dias: "Viernes y sábado", horario: "Desde las 19:00 hs", cerrado: false },
  { id: "dom", dias: "Domingo", horario: "Desde las 19:00 hs", cerrado: false },
];

export const UBICACION_DATA = {
  nombre: "Estación 713",
  direccion: "Alsina 2570",
  codigoPostal: "B7400",
  ciudad: "Olavarría, Provincia de Buenos Aires",
  nota: "Abierto de miércoles a domingo desde las 19:00 hs.",
  pagos: "[COMPLETAR: medios de pago aceptados]",
  servicios: ["[COMPLETAR: servicio 1]", "[COMPLETAR: servicio 2]"],
  accesibilidad: "[COMPLETAR: aclaración de acceso o estacionamiento]",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Alsina+2570+Olavarria+Buenos+Aires",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Alsina%202570%2C%20Olavarr%C3%ADa%2C%20Buenos%20Aires&output=embed",
};