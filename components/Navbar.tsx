"use client";
import { useState, useEffect } from "react";
import { useLang } from "@/lib/LanguageContext";

const t = {
  fr: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    links: [
      { label: "Home", href: "#hero" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Contact", href: "#quote" },
    ],
    cta: "Design Gratuit",
    ctaMobile: "Devis WhatsApp",
  },
  en: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    links: [
      { label: "Home", href: "#hero" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Contact", href: "#quote" },
    ],
    cta: "Free Design",
    ctaMobile: "WhatsApp Quote",
  },
  ar: {
    dir: "rtl" as const, font: "'Montserrat', sans-serif",
    links: [
      { label: "الرئيسية", href: "#hero" },
      { label: "مشاريعنا", href: "#portfolio" },
      { label: "تواصل معنا", href: "#quote" },
    ],
    cta: "تصميم مجاني",
    ctaMobile: "واتساب",
  },
};

export default function Navbar() {
  const { lang, setLang } = useLang();
  const l = t[lang];
  const isRTL = l.dir === "rtl";
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const WA = "https://wa.me/212687157634?text=Bonjour%20EliteBond%2C%20je%20souhaite%20un%20design%203D%20gratuit.";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        .nav-link {
          transition: color 0.25s ease;
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0; right: 0;
          height: 1px;
          background: #C9A84C;
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }
        .nav-link:hover { color: #C9A84C !important; }
        .nav-link:hover::after { transform: scaleX(1); }
        .nav-cta {
          transition: all 0.3s ease;
        }
        .nav-cta:hover {
          background: #d4aa4a !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 15px rgba(201,168,76,0.35);
        }
        .lang-btn { transition: all 0.25s ease; }
        .lang-btn:hover {
          color: #C9A84C !important;
          border-color: rgba(201,168,76,0.4) !important;
        }
        .lang-option { transition: all 0.2s ease; }
        .lang-option:hover {
          background: rgba(201,168,76,0.1) !important;
          color: #C9A84C !important;
        }
        .mobile-link { transition: color 0.2s ease; }
        .mobile-link:hover { color: #C9A84C !important; }
        .lang-switcher-desktop button {
          padding: 0.3rem 0.6rem;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          border: none;
          background: transparent;
        }
        @media (min-width: 901px) {
          .mobile-menu-container { display: none !important; }
          .burger-btn { display: none !important; }
        }
        @media (max-width: 900px) {
          .desktop-links { display: none !important; }
          .desktop-cta { display: none !important; }
          .desktop-lang { display: none !important; }
          nav { padding: 0 1.5rem !important; }
        }
      `}</style>

      <nav
        dir={l.dir}
        style={{
          position: "fixed", top: 0, left: 0, right: 0,
          zIndex: 1000,
          background: scrolled
            ? "rgba(4,4,10,0.98)"
            : "rgba(4,4,10,0.85)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
          transition: "background 0.4s ease, box-shadow 0.4s ease",
          boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.4)" : "none",
          padding: "0 3rem",
        }}
      >
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
          height: "65px",
          flexDirection: isRTL ? "row-reverse" : "row",
        }}>

          {/* Logo */}
          <a href="#hero" style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.5rem", fontWeight: 300,
            color: "#F5F3EE", textDecoration: "none",
            letterSpacing: "0.05em", flexShrink: 0,
            transition: "opacity 0.3s ease",
          }}>
            Elite<span style={{ color: "#C9A84C", fontStyle: "italic" }}>Bond</span>
          </a>

          {/* Desktop Links */}
          <div
            className="desktop-links"
            style={{
              display: "flex", alignItems: "center", gap: "2.5rem",
              flexDirection: isRTL ? "row-reverse" : "row",
            }}
          >
            {l.links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="nav-link"
                style={{
                  fontFamily: l.font, fontSize: "13px",
                  letterSpacing: isRTL ? "0.03em" : "0.15em",
                  textTransform: isRTL ? "none" : "uppercase",
                  color: "#9a9a9a", textDecoration: "none",
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div style={{
            display: "flex", alignItems: "center", gap: "0.8rem",
            flexDirection: isRTL ? "row-reverse" : "row",
          }}>

            {/* Language switcher — desktop */}
            <div
              className="desktop-lang"
              style={{
                display: "flex", alignItems: "center",
                border: "1px solid rgba(201,168,76,0.15)",
                overflow: "hidden",
              }}
            >
              {(["fr", "en", "ar"] as const).map((lg) => (
                <button
                  key={lg}
                  onClick={() => setLang(lg)}
                  style={{
                    padding: "0.35rem 0.7rem",
                    fontFamily: l.font, fontSize: "12px",
                    fontWeight: lang === lg ? 700 : 400,
                    color: lang === lg ? "#04040A" : "#6a6a6a",
                    background: lang === lg ? "#C9A84C" : "transparent",
                    border: "none",
                    borderRight: lg !== "ar" ? "1px solid rgba(201,168,76,0.15)" : "none",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    letterSpacing: "0.05em",
                  }}
                >
                  {lg.toUpperCase()}
                </button>
              ))}
            </div>

            {/* CTA */}
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta desktop-cta"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.4rem",
                padding: "0.55rem 1.2rem",
                background: "#C9A84C", color: "#04040A",
                fontFamily: l.font,
                fontSize: isRTL ? "14px" : "13px",
                fontWeight: 700,
                letterSpacing: isRTL ? "0.02em" : "0.1em",
                textTransform: isRTL ? "none" : "uppercase",
                textDecoration: "none",
              }}
            >
              ✦ {l.cta}
            </a>

            {/* Burger */}
            <button
              className="burger-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "transparent", border: "none",
                cursor: "pointer", padding: "0.5rem",
                display: "flex", flexDirection: "column", gap: "5px",
              }}
            >
              {[0, 1, 2].map((i) => (
                <span key={i} style={{
                  display: "block", height: "1px", width: "22px",
                  background: "#C9A84C",
                  transition: "all 0.3s ease",
                  transform: menuOpen
                    ? i === 0 ? "rotate(45deg) translate(4px, 4px)"
                      : i === 2 ? "rotate(-45deg) translate(4px, -4px)"
                      : "scaleX(0)"
                    : "none",
                }} />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className="mobile-menu-container"
          style={{ display: menuOpen ? "block" : "none" }}
        >
          <div style={{
            background: "rgba(4,4,10,0.99)",
            borderTop: "1px solid rgba(201,168,76,0.1)",
            padding: "1rem 0",
          }}>
            {l.links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="mobile-link"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "block",
                  fontFamily: l.font, fontSize: "14px",
                  letterSpacing: isRTL ? "0.02em" : "0.12em",
                  textTransform: isRTL ? "none" : "uppercase",
                  color: "#8a8a8a", textDecoration: "none",
                  padding: "0.9rem 1rem",
                  borderBottom: "1px solid rgba(201,168,76,0.05)",
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {link.label}
              </a>
            ))}

            {/* Mobile lang switcher */}
            <div style={{
              display: "flex", gap: "0", padding: "1rem",
              borderBottom: "1px solid rgba(201,168,76,0.05)",
            }}>
              {(["fr", "en", "ar"] as const).map((lg) => (
                <button
                  key={lg}
                  onClick={() => { setLang(lg); setMenuOpen(false); }}
                  style={{
                    flex: 1, padding: "0.5rem",
                    fontFamily: l.font, fontSize: "13px",
                    fontWeight: lang === lg ? 700 : 400,
                    color: lang === lg ? "#04040A" : "#6a6a6a",
                    background: lang === lg ? "#C9A84C" : "transparent",
                    border: "1px solid rgba(201,168,76,0.15)",
                    cursor: "pointer",
                  }}
                >
                  {lg.toUpperCase()}
                </button>
              ))}
            </div>

            <div style={{ padding: "1rem" }}>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "flex", alignItems: "center",
                  justifyContent: "center", gap: "0.5rem",
                  padding: "0.9rem",
                  background: "#C9A84C", color: "#04040A",
                  fontFamily: l.font, fontSize: "13px", fontWeight: 700,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                ✦ {l.ctaMobile}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

