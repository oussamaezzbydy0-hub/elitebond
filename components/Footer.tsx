"use client";
import { useLang } from "@/lib/LanguageContext";

const t = {
  fr: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    tagline: "Votre facade est votre premiere impression.",
    taglineSub: "Ne la laissez pas au hasard.",
    cta: "Demarrer mon projet",
    links: {
      title1: "Services",
      items1: ["Facade Commerciale", "Bardage Batiment", "Signaletique", "Design 3D Gratuit", "Maintenance & SAV", "Conception & Devis"],
      title2: "Entreprise",
      items2: ["A propos", "Nos Realisations", "Temoignages", "Contact"],
      title3: "Contact",
    },
    address: "Agadir, Maroc",
    phone1: "0687 157 634",
    phone2: "0637 966 585",
    email: "Elitebond35@gmail.com",
    hours: "Lun - Dim : 24h / 24",
    citiesLabel: "Nos zones d intervention",
    copyright: "EliteBond. Tous droits reserves.",
    legal: "Specialiste Alucobond & Facades au Maroc",
    waFloat: "Devis WhatsApp",
    badges: ["Design 3D Gratuit", "Alucobond Original", "Garantie 6 Mois"],
  },
  en: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    tagline: "Your facade is your first impression.",
    taglineSub: "Do not leave it to chance.",
    cta: "Start my project",
    links: {
      title1: "Services",
      items1: ["Commercial Facade", "Building Cladding", "Signage", "Free 3D Design", "Maintenance & SAV", "Conception & Devis"],
      title2: "Company",
      items2: ["About", "Our Projects", "Testimonials", "Contact"],
      title3: "Contact",
    },
    address: "Agadir, Morocco",
    phone1: "0687 157 634",
    phone2: "0637 966 585",
    email: "Elitebond35@gmail.com",
    hours: "Mon - Sun : 24h / 24",
    citiesLabel: "Our service areas",
    copyright: "EliteBond. All rights reserved.",
    legal: "Alucobond & Facade Specialist in Morocco",
    waFloat: "WhatsApp Quote",
    badges: ["Free 3D Design", "Original Alucobond", "6 Month Warranty"],
  },
  ar: {
    dir: "rtl" as const, font: "'Amiri', serif",
    tagline: "واجهتك هي انطباعك الاول.",
    taglineSub: "لا تتركها للصدفة.",
    cta: "ابدا مشروعي",
    links: {
      title1: "الخدمات",
      items1: ["واجهات تجارية", "بردة المباني", "اللافتات", "تصميم 3D مجاني", "الصيانة", "الدراسة والتسعير"],
      title2: "الشركة",
      items2: ["من نحن", "مشاريعنا", "اراء العملاء", "اتصل بنا"],
      title3: "التواصل",
    },
    address: "اكادير، المغرب",
    phone1: "0687 157 634",
    phone2: "0637 966 585",
    email: "Elitebond35@gmail.com",
    hours: "الاثنين - الاحد : 24 ساعة / 24",
    citiesLabel: "مناطق تدخلنا",
    copyright: "اليت بوند. جميع الحقوق محفوظة.",
    legal: "متخصصون في الالوكوبوند والواجهات بالمغرب",
    waFloat: "عرض سعر واتساب",
    badges: ["تصميم 3D مجاني", "الوكوبوند اصلي", "ضمان 6 اشهر"],
  },
};

const cities = [
  { cx: 128, cy: 210, name: "Agadir" },
  { cx: 112, cy: 222, name: "Ayt Melloul" },
  { cx: 155, cy: 220, name: "Taroudant" },
  { cx: 95, cy: 252, name: "Guelmim" },
  { cx: 208, cy: 148, name: "Casablanca" },
  { cx: 172, cy: 178, name: "Marrakech" },
  { cx: 130, cy: 182, name: "Essaouira" },
  { cx: 238, cy: 55, name: "Tanger" },
  { cx: 212, cy: 108, name: "Rabat" },
  { cx: 255, cy: 45, name: "Tetouan" },
];
export default function Footer() {
  const { lang } = useLang();
  const l = t[lang];
  const isRTL = l.dir === "rtl";
  const WA = "https://wa.me/212687157634?text=Bonjour%20EliteBond%2C%20je%20souhaite%20demarrer%20mon%20projet%20facade.";
  const year = new Date().getFullYear();

  return (
    <>
      <style>{`
        .footer-link { transition: all 0.25s ease; cursor: pointer; }
        .footer-link:hover { color: #C9A84C !important; }
        .wa-float { transition: all 0.3s ease; }
        .wa-float:hover { transform: scale(1.05) translateY(-2px); background: #1aad5a !important; }
        .footer-cta-btn { transition: all 0.3s ease; }
        .footer-cta-btn:hover { background: #d4aa4a !important; transform: translateY(-2px); }
        .social-btn { transition: all 0.25s ease; }
        .social-btn:hover { background: rgba(201,168,76,0.15) !important; border-color: rgba(201,168,76,0.4) !important; color: #C9A84C !important; }
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .footer-cta-section { padding: 3rem 1.5rem !important; }
          footer { padding: 4rem 1.5rem 2rem !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* CTA Banner */}
      <div
        className="footer-cta-section"
        dir={l.dir}
        style={{
          background: "linear-gradient(135deg, #0a0a14 0%, #0d0d0a 100%)",
          padding: "5rem 4rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          borderTop: "1px solid rgba(201,168,76,0.12)",
          borderBottom: "1px solid rgba(201,168,76,0.12)",
        }}
      >
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px", height: "300px",
          background: "radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}>🏆</div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
            fontWeight: 300, color: "#F5F3EE",
            marginBottom: "0.5rem", lineHeight: 1.2,
          }}>
            {l.tagline}
          </h2>
          <p style={{
            fontFamily: l.font, fontSize: "1.1rem",
            fontWeight: 300, color: "#C9A84C",
            marginBottom: "2.5rem", fontStyle: "italic",
          }}>
            {l.taglineSub}
          </p>
          <a href={WA} target="_blank" rel="noopener noreferrer"
            className="footer-cta-btn"
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.6rem",
              padding: "1.1rem 2.5rem",
              background: "#C9A84C", color: "#04040A",
              fontFamily: l.font, fontSize: "13px", fontWeight: 700,
              letterSpacing: "0.12em", textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            {l.cta}
          </a>
          <div style={{
            display: "flex", gap: "2rem", flexWrap: "wrap",
            justifyContent: "center", marginTop: "2rem",
          }}>
            {l.badges.map((b, i) => (
              <span key={i} style={{ fontFamily: l.font, fontSize: "13px", color: "#5a5a6a" }}>
                ✅ {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <footer dir={l.dir} style={{ background: "#030308", padding: "5rem 4rem 2rem", position: "relative" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="footer-grid" style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1.5fr",
            gap: "3rem", marginBottom: "3rem",
          }}>

            {/* Brand + Map */}
            <div>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.8rem", fontWeight: 300,
                color: "#F5F3EE", marginBottom: "0.3rem",
              }}>
                Elite<span style={{ color: "#C9A84C", fontStyle: "italic" }}>Bond</span>
              </div>
              <div style={{
                fontFamily: l.font, fontSize: "12px",
                letterSpacing: "0.2em", textTransform: "uppercase",
                color: "#4a4a5a", marginBottom: "1rem",
              }}>
                {l.legal}
              </div>
              <p style={{
                fontFamily: l.font, fontSize: "13px",
                lineHeight: 1.8, color: "#5a5a6a",
                marginBottom: "1.2rem",
                textAlign: isRTL ? "right" : "left",
              }}>
                {l.tagline}
              </p>

              {/* Morocco Map */}
              <div style={{
                border: "1px solid rgba(201,168,76,0.12)",
                background: "rgba(201,168,76,0.02)",
                padding: "1rem",
                marginBottom: "1.5rem",
              }}>
                <div style={{
                  fontFamily: l.font, fontSize: "11px",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  color: "#C9A84C", marginBottom: "0.8rem",
                }}>
                  📍 {l.citiesLabel}
                </div>
                <svg viewBox="0 0 340 310" style={{ width: "100%", maxWidth: "260px", display: "block" }}>
                  {/* Morocco realistic shape */}
                  <path
                    d="M 255 18 L 268 22 L 278 35 L 282 52 L 275 68 L 260 78 L 268 90 L 272 108 L 265 125 L 258 140 L 248 155 L 235 168 L 220 178 L 205 185 L 192 195 L 178 205 L 162 212 L 148 215 L 135 212 L 120 215 L 108 220 L 98 228 L 90 240 L 85 255 L 78 268 L 70 278 L 58 285 L 48 282 L 38 270 L 35 255 L 38 238 L 42 222 L 40 205 L 38 188 L 40 170 L 45 155 L 52 140 L 55 125 L 52 108 L 55 92 L 62 78 L 72 65 L 82 52 L 90 40 L 102 28 L 118 20 L 135 15 L 152 12 L 170 13 L 188 16 L 205 18 L 222 16 L 238 15 Z"
                    fill="rgba(201,168,76,0.08)"
                    stroke="rgba(201,168,76,0.35)"
                    strokeWidth="1.2"
                  />
                  {/* Sahara extension */}
                  <path
                    d="M 70 278 L 58 285 L 48 282 L 38 270 L 35 255 L 32 290 L 35 308 L 55 308 L 75 305 L 85 295 L 78 268 Z"
                    fill="rgba(201,168,76,0.04)"
                    stroke="rgba(201,168,76,0.12)"
                    strokeWidth="1"
                    strokeDasharray="4,3"
                  />
                  {/* Atlantic coast highlight */}
                  <path
                    d="M 52 140 L 45 155 L 40 170 L 38 188 L 40 205 L 42 222 L 38 238 L 35 255 L 32 290"
                    fill="none"
                    stroke="rgba(201,168,76,0.2)"
                    strokeWidth="1.5"
                  />
                  {/* Connection line between cities */}
                  <polyline
                    points="255,45 238,55 212,108 208,148 172,178 130,182 128,210 112,222 95,252"
                    fill="none"
                    stroke="rgba(201,168,76,0.18)"
                    strokeWidth="0.8"
                    strokeDasharray="3,3"
                  />

                  {/* Cities */}
                  {cities.map((city, i) => (
                    <g key={i}>
                      <circle cx={city.cx} cy={city.cy} r={8} fill="#C9A84C" opacity={0.1} />
                      <circle cx={city.cx} cy={city.cy} r={3.5} fill="#C9A84C" opacity={0.95} />
                      <circle cx={city.cx} cy={city.cy} r={1.2} fill="#f0d070" />
                      <text
                        x={city.cx + (city.cx > 185 ? -11 : 10)}
                        y={city.cy + 4}
                        fontFamily="Montserrat, sans-serif"
                        fontSize="8"
                        fill="#C9A84C"
                        opacity={0.85}
                        textAnchor={city.cx > 185 ? "end" : "start"}
                      >
                        {city.name}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Social */}
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {["📘", "📸", "💼"].map((icon, i) => (
                  <button key={i} className="social-btn" style={{
                    width: "36px", height: "36px",
                    background: "transparent",
                    border: "1px solid rgba(201,168,76,0.15)",
                    color: "#5a5a6a", cursor: "pointer", fontSize: "0.9rem",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 style={{
                fontFamily: l.font, fontSize: "13px",
                letterSpacing: "0.15em", textTransform: "uppercase",
                color: "#C9A84C", marginBottom: "1.5rem",
                textAlign: isRTL ? "right" : "left",
              }}>
                {l.links.title1}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {l.links.items1.map((item, i) => (
                  <li key={i} style={{ marginBottom: "0.7rem" }}>
                    <span className="footer-link" style={{
                      fontFamily: l.font, fontSize: "13px",
                      color: "#5a5a6a", display: "block",
                      textAlign: isRTL ? "right" : "left",
                    }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 style={{
                fontFamily: l.font, fontSize: "13px",
                letterSpacing: "0.15em", textTransform: "uppercase",
                color: "#C9A84C", marginBottom: "1.5rem",
                textAlign: isRTL ? "right" : "left",
              }}>
                {l.links.title2}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {l.links.items2.map((item, i) => (
                  <li key={i} style={{ marginBottom: "0.7rem" }}>
                    <span className="footer-link" style={{
                      fontFamily: l.font, fontSize: "13px",
                      color: "#5a5a6a", display: "block",
                      textAlign: isRTL ? "right" : "left",
                    }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 style={{
                fontFamily: l.font, fontSize: "13px",
                letterSpacing: "0.15em", textTransform: "uppercase",
                color: "#C9A84C", marginBottom: "1.5rem",
                textAlign: isRTL ? "right" : "left",
              }}>
                {l.links.title3}
              </h4>
              {[
                { icon: "📍", value: l.address },
                { icon: "📱", value: l.phone1 },
                { icon: "📱", value: l.phone2 },
                { icon: "✉️", value: l.email },
                { icon: "🕐", value: l.hours },
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", gap: "0.7rem",
                  alignItems: "flex-start", marginBottom: "0.8rem",
                  flexDirection: isRTL ? "row-reverse" : "row",
                }}>
                  <span style={{ fontSize: "0.85rem", marginTop: "0.1rem", flexShrink: 0 }}>{item.icon}</span>
                  <span style={{
                    fontFamily: l.font, fontSize: "13px",
                    color: "#5a5a6a", lineHeight: 1.6,
                    textAlign: isRTL ? "right" : "left",
                  }}>
                    {item.value}
                  </span>
                </div>
              ))}
              <a href={WA} target="_blank" rel="noopener noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.5rem",
                  padding: "0.7rem 1.2rem",
                  background: "rgba(37,211,102,0.08)",
                  border: "1px solid rgba(37,211,102,0.2)",
                  color: "#25D366",
                  fontFamily: l.font, fontSize: "13px", fontWeight: 600,
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  marginTop: "0.5rem",
                }}
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{
            borderTop: "1px solid rgba(201,168,76,0.08)",
            paddingTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap", gap: "1rem",
            flexDirection: isRTL ? "row-reverse" : "row",
          }}>
            <span style={{ fontFamily: l.font, fontSize: "12px", color: "#3a3a4a" }}>
              © {year} {l.copyright}
            </span>
            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <span style={{ color: "#C9A84C", fontSize: "0.7rem" }}>✦</span>
              <span style={{ fontFamily: l.font, fontSize: "12px", color: "#3a3a4a" }}>
                Alucobond Original - Garantie 20 Ans
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a href={WA} target="_blank" rel="noopener noreferrer"
        className="wa-float"
        style={{
          position: "fixed",
          bottom: "2rem",
          right: isRTL ? "auto" : "2rem",
          left: isRTL ? "2rem" : "auto",
          zIndex: 999,
          display: "flex", alignItems: "center", gap: "0.6rem",
          padding: "0.8rem 1.2rem",
          background: "#25D366", color: "#fff",
          fontFamily: l.font, fontSize: "13px", fontWeight: 700,
          textDecoration: "none",
          boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
        }}
      >
        💬 {l.waFloat}
      </a>
    </>
  );
}