import show1Img from "../assets/Shows/Show1.webp";
import show2Img from "../assets/Shows/Show2.webp";
import show3Img from "../assets/Shows/Show3.webp";

export const SHOWS_DATA = [
  {
    id: "show-1",
    fecha: "Viernes 18 de Dic",
    hora: "22:30 hs",
    titulo: "Rock & Blues en Vivo",
    estilo: "Banda en vivo",
    descripcion: "Bandas de Olavarría y la zona, birra tirada y entrada libre.",
    imagen: show1Img,
    destacado: true,
  },
  {
    id: "show-2",
    fecha: "Sábado 19 de Dic",
    hora: "23:00 hs",
    titulo: "DJ Set & Noche de Barra",
    estilo: "DJ Set",
    descripcion: "Selección musical, tragos, vermuts y toda la cocina abierta.",
    imagen: show2Img,
    destacado: false,
  },
  {
    id: "show-3",
    fecha: "Jueves 24 de Dic",
    hora: "21:30 hs",
    titulo: "Acústico de Previa",
    estilo: "Acústico",
    descripcion: "Formato íntimo para arrancar temprano con birra y picadas.",
    imagen: show3Img,
    destacado: false,
  },
];