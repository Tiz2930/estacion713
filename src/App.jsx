import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import PropuestaPromos from "./components/PropuestaPromos/PropuestaPromos";
import Shows from "./components/Shows/Shows";
import Resenas from "./components/Resenas/Resenas";
import HorarioUbicacion from "./components/HorarioUbicacion/HorarioUbicacion";
import Reservas from "./components/Reservas/Reservas";
import Footer from "./components/Footer/Footer";
import MenuPage from "./components/Menu/Menu";
import WhatsappFloat from "./components/WhatsappFloat/WhatsappFloat";

function HomePage() {
  return (
    <main>
      <Hero />
      <PropuestaPromos />
      <Shows />
      <Resenas />
      <HorarioUbicacion />
      <Reservas />
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
      </Routes>
      <Footer />
      <WhatsappFloat />
    </BrowserRouter>
  );
}

export default App;