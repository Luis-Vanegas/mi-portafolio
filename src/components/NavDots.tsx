"use client";

import { useState, useEffect } from "react";

const SECTIONS = [
  { id: "hero", label: "Inicio" },
  { id: "about", label: "Sobre mí" },
  { id: "projects", label: "Proyectos" },
  { id: "contact", label: "Contacto" },
];

export default function NavDots() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
          setActive(id);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed left-6 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-3"
      aria-label="Navegación de secciones"
    >
      {SECTIONS.map(({ id, label }) => (
        <button
          key={id}
          className={`nav-dot${active === id ? " active" : ""}`}
          aria-label={label}
          title={label}
          onClick={() => {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      ))}
    </nav>
  );
}
