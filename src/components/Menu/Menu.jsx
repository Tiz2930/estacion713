import React, { useState } from "react";
import { CATEGORIES, MENU_ITEMS } from "../../data/menuData";
import "./Menu.css";

const formatPrecio = (valor) =>
    new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0,
    }).format(valor);

const MenuPage = () => {
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);

    const handleSelectCategoria = (catId) => {
        setCategoriaSeleccionada(catId);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleVolverCategorias = () => {
        setCategoriaSeleccionada(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const categoriaActual = CATEGORIES.find((cat) => cat.id === categoriaSeleccionada);

    const itemsDeCategoria = MENU_ITEMS.filter(
        (item) => item.categoria === categoriaSeleccionada && item.precio > 0
    );

    // VISTA 1: TODAS LAS CATEGORÍAS EN PANTALLA COMPLETA
    if (!categoriaSeleccionada) {
        return (
            <section className="menu-screen" aria-label="Categorías del menú">
                <div className="menu-container">
                    <div className="menu-hero">
                        <span className="menu-kicker">ESTACIÓN 713</span>
                        <h1 className="menu-title">Nuestra Carta</h1>
                        <p className="menu-subtitle">Elegí una categoría para ver las opciones</p>
                    </div>

                    <div className="menu-cat-grid">
                        {CATEGORIES.map((cat) => {
                            const cantidad = MENU_ITEMS.filter(
                                (item) => item.categoria === cat.id && item.precio > 0
                            ).length;

                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    className={`menu-cat-card ${cat.featured ? "is-featured" : ""}`}
                                    onClick={() => handleSelectCategoria(cat.id)}
                                >
                                    <div className="menu-cat-card-top">
                                        <span className="menu-cat-name">{cat.label}</span>
                                    </div>

                                    <div className="menu-cat-card-bottom">
                                        {cat.note ? (
                                            <span className="menu-cat-note">{cat.note}</span>
                                        ) : (
                                            <span className="menu-cat-count">{cantidad} opciones</span>
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>
        );
    }

    // VISTA 2: COMIDAS / BEBIDAS DE LA CATEGORÍA ELEGIDA
    return (
        <section className="menu-screen" aria-label={categoriaActual?.label}>
            <div className="menu-container">
                <div className="menu-detail-topbar">
                    <button
                        type="button"
                        className="menu-back-btn"
                        onClick={handleVolverCategorias}
                    >
                        <i className="bi bi-arrow-left" aria-hidden="true"></i>
                        <span>Todas las categorías</span>
                    </button>
                </div>

                <div className="menu-detail-header">
                    <div>
                        <h1 className="menu-detail-title">{categoriaActual?.label}</h1>
                        {categoriaActual?.note && (
                            <p className="menu-detail-note">{categoriaActual.note}</p>
                        )}
                    </div>
                    <span className="menu-detail-badge">
                        {itemsDeCategoria.length} {itemsDeCategoria.length === 1 ? "opción" : "opciones"}
                    </span>
                </div>

                <div className="menu-items-grid">
                    {itemsDeCategoria.map((item) => (
                        <article key={item.id} className="menu-item-card">
                            {item.imagen && (
                                <div className="menu-item-img-wrap">
                                    <img
                                        src={item.imagen}
                                        alt={item.name}
                                        className="menu-item-img"
                                        loading="lazy"
                                    />
                                </div>
                            )}

                            <div className="menu-item-content">
                                <div className="menu-item-header">
                                    <h2 className="menu-item-name">{item.name}</h2>
                                    <span className="menu-item-price">{formatPrecio(item.precio)}</span>
                                </div>

                                {item.descripcion && (
                                    <p className="menu-item-desc">{item.descripcion}</p>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MenuPage;