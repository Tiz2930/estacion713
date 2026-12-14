import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import MenuPage from "./components/Menu/Menu";

function HomePage() {
  return (
    <main>
      <Hero />
      {/* Aquí van tus demás secciones: Shows, Horarios y ubicación, Reservas */}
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
    </BrowserRouter>
  );
}

export default App;