import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../../assets/Logo.png";
import "./Navbar.css";

const navbarlinks = [
  { id: 1, title: "Inicio", to: "/", hash: "#inicio" },
  { id: 2, title: "Menú", to: "/menu", hash: "" },
  { id: 3, title: "Shows", to: "/", hash: "#shows" },
  { id: 4, title: "Horarios y ubicación", to: "/", hash: "#hora-ubi" },
  { id: 5, title: "Reservas", to: "/", hash: "#reservas" },
];

const navBarRedes = [
  { id: 1, title: "Instagram", link: "https://www.instagram.com/estacion713/", icon: "bi bi-instagram" },
  { id: 2, title: "WhatsApp", link: "https://wa.me/2284232233", icon: "bi bi-whatsapp" },
];

const sectionIds = ["inicio", "shows", "hora-ubi", "reservas"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#inicio");
  const { pathname } = useLocation();

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  const isItemActive = (item) => {
    if (item.to === "/menu") {
      return pathname === "/menu";
    }
    return pathname === "/" && activeSection === item.hash;
  };

  const handleLinkClick = (item) => {
    closeMenu();

    if (item.to === "/" && item.hash && pathname === "/") {
      const target = document.querySelector(item.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        setActiveSection(item.hash);
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="navbar">
      <div className="navbar-inner">
        <Link
          to="/"
          className="navbar-logo"
          onClick={() => {
            closeMenu();
            setActiveSection("#inicio");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <img src={Logo} alt="Estacion 713" />
        </Link>

        <button
          type="button"
          className="navbar-btn"
          onClick={toggleMenu}
          aria-label={isOpen ? "Cerrar Menu" : "Abrir Menu"}
          aria-expanded={isOpen}
        >
          <i className={isOpen ? "bi bi-x-lg" : "bi bi-list"}></i>
        </button>

        <nav
          className={`navbar-menu ${isOpen ? "active" : ""}`}
          aria-label="Navegacion principal"
        >
          <ul className="navbar-links">
            {navbarlinks.map((item) => {
              const destination = item.hash ? `${item.to}${item.hash}` : item.to;
              const active = isItemActive(item);

              return (
                <li key={item.id}>
                  <Link
                    to={destination}
                    className={active ? "active-link" : ""}
                    onClick={() => handleLinkClick(item)}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ul className="navbar-redes">
            {navBarRedes.map((red) => (
              <li key={red.id}>
                <a
                  href={red.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={red.title}
                  onClick={closeMenu}
                >
                  <i className={red.icon}></i>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;