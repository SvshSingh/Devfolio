"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, Close } from "./Icons";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "opensource", label: "Open source" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 140;
      let cur = "hero";
      document.querySelectorAll<HTMLElement>("main section").forEach((s) => {
        if (s.offsetTop <= y) cur = s.id;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLight = mounted && theme === "light";

  return (
    <>
      <header>
        <div className="container">
          <nav className="nav">
            <a className="brand" href="#hero">
              <span className="mark">SS</span>
              <span className="full">Sourav Singh</span>
              <span className="short">Sourav</span>
            </a>
            <div className="nav-links">
              {SECTIONS.map((s, i) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={active === s.id ? "active" : ""}
                >
                  <span className="idx mono">0{i + 1}</span>
                  {s.label}
                </a>
              ))}
            </div>
            <div className="nav-right">
              <button
                className="theme-switch"
                role="switch"
                aria-checked={!isLight}
                aria-label="Dark mode"
                title={isLight ? "Switch to dark mode" : "Switch to light mode"}
                onClick={() => setTheme(isLight ? "dark" : "light")}
              >
                <Sun width={15} height={15} />
                <Moon width={15} height={15} />
                <span className="knob" />
              </button>
              <a className="btn btn-primary" href="/resume.pdf" target="_blank" rel="noopener">
                Résumé
              </a>
              <button
                className="icon-btn hamb"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
              >
                <Menu width={20} height={20} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div className={`mmenu ${menuOpen ? "open" : ""}`}>
        <button className="icon-btn close" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
          <Close width={20} height={20} />
        </button>
        {SECTIONS.map((s, i) => (
          <a key={s.id} href={`#${s.id}`} onClick={() => setMenuOpen(false)}>
            <span className="idx">0{i + 1}</span>
            {s.label}
          </a>
        ))}
      </div>
    </>
  );
}
