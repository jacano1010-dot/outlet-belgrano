"use client";

import { useEffect, useState } from "react";
import { products, categories } from "../data/products";
import { store } from "../data/store";

const formatPrice = (value) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);

const waLink = (message) =>
  `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`;

function whatsappProduct(product) {
  return waLink(
    `Hola! Quiero hacer un pedido de esta prenda: ${product.name} (${formatPrice(product.price)}). Tipo de ropa: ${product.category}. Detalle: ${product.description} ¿Hay stock en el local? ¿Qué talles y colores hay disponibles? ¿Cómo puedo pagar y retirar?`
  );
}

function ProductCard({ product }) {
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  return (
    <article className="card">
      <div className="card-image-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} className="card-image" />
        {product.badge && <span className="badge">{product.badge}</span>}
        {discount > 0 && <span className="discount">-{discount}%</span>}
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-desc">{product.description}</p>
        <div className="card-meta">
          <span>{product.category}</span>
          <span>
            {product.colors.length} colores · Talles {product.sizes.join(", ")}
          </span>
        </div>
        <div className="price-row">
          {product.oldPrice && (
            <span className="old-price">{formatPrice(product.oldPrice)}</span>
          )}
          <span className="price">{formatPrice(product.price)}</span>
        </div>
        <p className="price-note">
          {formatPrice(Math.round(product.price * 0.9))} con transferencia · 6
          cuotas sin interés
        </p>
        <a
          href={whatsappProduct(product)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-wa card-btn"
        >
          Pedir por WhatsApp
        </a>
      </div>
    </article>
  );
}

const MOBILE_COLUMNS = 1;
const MOBILE_PER_PAGE = 2;

function chunk(items, size) {
  const groups = [];
  for (let i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

function CatalogCarousel({ items, resetKey }) {
  const [isMobile, setIsMobile] = useState(false);
  const [index, setIndex] = useState(0);
  const grouped = chunk(items, MOBILE_PER_PAGE);
  const pages = Math.max(1, grouped.length);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 720px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    setIndex(0);
  }, [resetKey]);

  useEffect(() => {
    if (!isMobile || pages < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % pages);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isMobile, pages]);

  if (!isMobile || items.length === 0) {
    return (
      <div className="grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  }

  const move = (direction) =>
    setIndex((current) => (current + direction + pages) % pages);

  return (
    <div className="catalog-carousel catalog-mobile">
      <div className="cards-viewport">
        <div
          className="cards-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {grouped.map((group, pageIndex) => (
            <div
              className="cards-page"
              key={pageIndex}
              style={{
                gridTemplateColumns: `repeat(${MOBILE_COLUMNS}, minmax(0, 1fr))`,
              }}
            >
              {group.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ))}
        </div>
        {pages > 1 && (
          <>
            <button
              type="button"
              className="carousel-arrow carousel-prev"
              onClick={() => move(-1)}
              aria-label="Ver productos anteriores"
            >
              ‹
            </button>
            <button
              type="button"
              className="carousel-arrow carousel-next"
              onClick={() => move(1)}
              aria-label="Ver productos siguientes"
            >
              ›
            </button>
          </>
        )}
      </div>
      {pages > 1 && (
        <div className="carousel-controls">
          <span className="carousel-count">
            {index + 1} / {pages}
          </span>
          <div className="carousel-dots" aria-hidden="true">
            {Array.from({ length: pages }, (_, page) => (
              <span
                key={page}
                className={page === index ? "dot dot-active" : "dot"}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [search, setSearch] = useState("");

  const visible = products.filter((p) => {
    const matchCategory =
      activeCategory === "Todos" ||
      p.category === activeCategory ||
      (activeCategory === "SALE" &&
        /sale|off|%/i.test(p.badge || ""));
    const searchable = `${p.name} ${p.description} ${p.category}`.toLowerCase();
    const matchSearch = searchable.includes(search.trim().toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <main>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-mark" aria-label="Logo Outlet Belgrano">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <circle
                  cx="32"
                  cy="32"
                  r="29"
                  fill="none"
                  stroke="#1a1a1a"
                  strokeWidth="2"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="23"
                  fill="none"
                  stroke="#00aef0"
                  strokeWidth="4"
                />
                <text
                  x="32"
                  y="43"
                  fontFamily="Helvetica, Arial, sans-serif"
                  fontSize="30"
                  fontWeight="700"
                  fill="#00aef0"
                  textAnchor="middle"
                >
                  b
                </text>
              </svg>
            </span>
            <div>
              <strong>{store.name}</strong>
              <small>{store.tagline}</small>
            </div>
          </div>
          <a
            href={waLink(
              "Hola! Quiero ver qué productos tienen disponibles en el local."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <p className="kicker">Sin cuenta · Sin registro · Consultá directo</p>
          <h1>
            Moda de mujer,
            <br /> bikinis y precios que convienen.
          </h1>
          <p className="hero-copy">
            Vestidos, tops, jeans, blazers, polleras, bikinis y enterizos.
            Elegí lo que te gusta y escribinos por WhatsApp para consultar stock,
            talles y forma de pago.
          </p>
          <div className="hero-actions">
            <a href="#catalogo" className="btn btn-dark">
              Ver catálogo
            </a>
            <a
              href={waLink(
                "Hola! Quiero ver qué productos hay disponibles en el local y cómo pagar."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Consultar disponibilidad
            </a>
          </div>
        </div>
      </section>

      <section className="benefits">
        <div className="benefits-inner">
          {store.benefits.map((benefit) => (
            <div key={benefit} className="benefit">
              <span className="benefit-dot" /> {benefit}
            </div>
          ))}
        </div>
      </section>

      <section id="catalogo" className="catalog">
        <div className="section-head">
          <div>
            <p className="kicker">Catálogo</p>
            <h2>Todos los productos</h2>
          </div>
          <input
            className="search"
            type="search"
            placeholder="Buscar producto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                "chip" + (activeCategory === category ? " chip-active" : "")
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="empty">
            No encontramos productos con ese nombre. Probá con otra búsqueda.
          </p>
        ) : (
          <CatalogCarousel
            items={visible}
            resetKey={`${activeCategory}|${search}`}
          />
        )}
      </section>

      <section className="local">
        <div className="local-inner">
          <div>
            <p className="kicker">Visitános</p>
            <h2>{store.name}</h2>
            <p className="local-copy">
              Retirá tu compra en el local o consultá por WhatsApp si lo que
              buscás está disponible. Estamos en {store.city}.
            </p>
            <div className="local-actions">
              <a
                href={waLink(
                  "Hola! Quiero ver si hay disponibilidad de un producto en el local."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                Consultar stock en el local
              </a>
              <a
                href={waLink(
                  "Hola! ¿Cuáles son las formas de pago y se puede retirar en el local?"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Formas de pago
              </a>
            </div>
          </div>
          <div className="local-card">
            <p className="local-label">Formas de pago</p>
            <p>{store.payment}</p>
            <p className="local-label">Ubicación</p>
            <p>
              <a href={store.mapsUrl} target="_blank" rel="noopener noreferrer">
                Ver en Google Maps ↗
              </a>
            </p>
            <p className="coords">
              {store.coordinates.lat}, {store.coordinates.lng}
            </p>
          </div>
        </div>
      </section>

      <a
        href={waLink(
          "Hola! Quiero hacer un pedido de ropa de mujer: vestidos, tops, jeans, blazers, polleras, bikinis o enterizos. ¿Qué tienen disponible y cómo puedo pagar?"
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="float-wa"
        aria-label="Abrir WhatsApp"
      >
        WA
      </a>

      <footer>
        <p>
          {store.name} · {store.phone} · {store.city}
        </p>
        <p>Catálogo de prueba. Precios y productos se actualizan seguido.</p>
      </footer>
    </main>
  );
}
