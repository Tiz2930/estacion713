import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../../assets/Logo.png";
import "./Navbar.css";

const navbarlinks = [
  { id: 1, title: "Inicio", to: "/", hash: "#inicio" },
  { id: 2, title: "Menú", to: "/menu", hash: "" },
  { id: 3, title: "Promos", to: "/", hash: "#promos" },
  { id: 4, title: "Shows", to: "/", hash: "#shows" },
  { id: 5, title: "Horarios y ubicación", to: "/", hash: "#hora-ubi" },
  { id: 6, title: "Reservas", to: "/", hash: "#reservas" },
];

const navBarRedes = [
  { id: 1, title: "Instagram", link: "https://www.instagram.com/estacion713/", icon: "bi bi-instagram" },
  { id: 2, title: "WhatsApp", link: "https://wa.me/2284232233", icon: "bi bi-whatsapp" },
];

const sectionIds = ["inicio", "promos", "shows", "hora-ubi", "reservas"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#inicio");
  const { pathname, hash } = useLocation();

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (pathname !== "/") return;

    if (hash && hash !== "#inicio") {
      const timer = setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          setActiveSection(hash);
        }
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveSection("#inicio");
  }, [pathname, hash]);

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

    if (item.hash === "#inicio" && pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("#inicio");
      return;
    }

    if (item.to === "/" && item.hash && pathname === "/") {
      const target = document.querySelector(item.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        setActiveSection(item.hash);
      }
      return;
    }

    if (item.to === "/menu") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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

        <div className={`navbar-menu ${isOpen ? "active" : ""}`}>
          <nav className="navbar-nav" aria-label="Navegacion principal">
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
          </nav>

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
        </div>
      </div>
    </div>
  );
};

export default Navbar;