"use client";
import { useLang } from "@/lib/LanguageContext";

const t = {
  fr: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "Specialiste Alucobond au Maroc",
    h1a: "Votre Facade.",
    h1b: "Votre Image.",
    h1c: "Notre Expertise.",
    sub: "Design 3D gratuit en 24h + installation garantie 6 mois.",
    hint: "Envoyez une photo de votre facade sur WhatsApp.",
    cta1: "Design 3D Gratuit",
    cta2: "Voir nos projets",
    stats: [
      { value: "+157", label: "Projets livres" },
      { value: "6", label: "Mois maintenance" },
      { value: "24h", label: "Design 3D" },
      { value: "6", label: "Mois garantie pose" },
    ],
  },
  en: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "Alucobond Specialist in Morocco",
    h1a: "Your Facade.",
    h1b: "Your Image.",
    h1c: "Our Expertise.",
    sub: "Free 3D design in 24h + 6 month installation warranty.",
    hint: "Send a photo of your facade on WhatsApp.",
    cta1: "Free 3D Design",
    cta2: "View our projects",
    stats: [
      { value: "+157", label: "Projects delivered" },
      { value: "20", label: "Ans garantie alucobond" },
      { value: "24h", label: "3D Design" },
      { value: "6", label: "Month warranty" },
    ],
  },
  ar: {
    dir: "rtl" as const, font: "'Montserrat', sans-serif",
    eyebrow: "متخصصون في الألوكوبوند بالمغرب",
    h1a: "واجهتك.",
    h1b: "صورتك.",
    h1c: "خبرتنا.",
    sub: "تصميم 3D مجاني في 24 ساعة + ضمان تركيب 6 أشهر.",
    hint: "أرسل صورة واجهتك على واتساب.",
    cta1: "تصميم 3D مجاني",
    cta2: "شاهد مشاريعنا",
    stats: [
      { value: "+157", label: "مشروع منجز" },
      { value: "20", label: "سنة ضمان" },
      { value: "24h", label: "تصميم 3D" },
      { value: "6", label: "أشهر ضمان" },
    ],
  },
};

export default function Hero() {
  const { lang } = useLang();
  const l = t[lang];
  const isRTL = l.dir === "rtl";
  const WA = "https://wa.me/212687157634?text=Bonjour%20EliteBond%2C%20je%20souhaite%20un%20design%203D%20gratuit.";

  return (
    <>
      <style>{`
        @keyframes heroFade {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(201,168,76,0.4); }
          50% { box-shadow: 0 0 0 14px rgba(201,168,76,0); }
        }
        @keyframes scrollAnim {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.4; }
        }
        .hero-cta-primary {
          animation: pulse 2.5s infinite;
          transition: all 0.3s ease;
        }
        .hero-cta-primary:hover {
          background: #d4aa4a !important;
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(201,168,76,0.45);
        }
        .hero-cta-secondary { transition: all 0.3s ease; }
        .hero-cta-secondary:hover {
          background: rgba(201,168,76,0.1) !important;
          border-color: rgba(201,168,76,0.5) !important;
          color: #C9A84C !important;
        }
        .stat-card { transition: all 0.3s ease; }
        .stat-card:hover {
          border-color: rgba(201,168,76,0.4) !important;
          transform: translateY(-3px);
          background: rgba(10,10,18,0.95) !important;
        }
        @media (max-width: 768px) {
          .hero-stats { grid-template-columns: repeat(2, 1fr) !important; }
          .hero-ctas { flex-direction: column !important; align-items: center !important; }
          section[id="hero"] { padding: 7rem 1.5rem 4rem !important; }
          .hero-h1 { font-size: clamp(2.5rem, 8vw, 4rem) !important; }
        }
      `}</style>

      <section
        id="hero"
        dir={l.dir}
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "9rem 2rem 5rem",
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        {/* BG Image — facade moderne */}
        <div style={{
          position: "absolute", inset: 0,
        backgroundImage: "url('/projects/hero-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          zIndex: 0,
          transform: "scale(1.03)",
        }} />

        {/* Overlay dark gradient */}
        <div style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(
            180deg,
            rgba(4,4,10,0.82) 0%,
            rgba(4,4,10,0.55) 30%,
            rgba(4,4,10,0.65) 60%,
            rgba(4,4,10,0.96) 100%
          )`,
          zIndex: 1,
        }} />

        {/* Gold panel lines overlay */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              transparent, transparent 79px,
              rgba(201,168,76,0.04) 79px,
              rgba(201,168,76,0.04) 80px
            ),
            repeating-linear-gradient(
              90deg,
              transparent, transparent 119px,
              rgba(201,168,76,0.03) 119px,
              rgba(201,168,76,0.03) 120px
            )
          `,
          zIndex: 2,
          pointerEvents: "none",
        }} />

        {/* Gold center glow */}
        <div style={{
          position: "absolute",
          top: "40%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: "700px", height: "400px",
          background: "radial-gradient(ellipse, rgba(201,168,76,0.08) 0%, transparent 65%)",
          pointerEvents: "none", zIndex: 2,
        }} />

        {/* Top gold line */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "2px",
          background: "linear-gradient(90deg, transparent 0%, #C9A84C 30%, #f0d070 50%, #C9A84C 70%, transparent 100%)",
          zIndex: 3,
        }} />

        {/* Content */}
        <div style={{
          position: "relative", zIndex: 4,
          maxWidth: "850px", width: "100%",
          margin: "0 auto",
        }}>

          {/* Eyebrow */}
          <div style={{
            display: "inline-flex", alignItems: "center",
            gap: "0.75rem", marginBottom: "2rem",
            animation: "heroFade 0.6s ease 0s both",
            justifyContent: "center",
          }}>
            <span style={{ display: "block", width: "25px", height: "1px", background: "#C9A84C", opacity: 0.8 }} />
            <span style={{
              fontFamily: l.font, fontSize: "13px",
              letterSpacing: isRTL ? "0.05em" : "0.35em",
              textTransform: "uppercase", color: "#C9A84C",
            }}>
              {l.eyebrow}
            </span>
            <span style={{ display: "block", width: "25px", height: "1px", background: "#C9A84C", opacity: 0.8 }} />
          </div>

          {/* H1 */}
          <h1
            className="hero-h1"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(3rem, 6vw, 5.5rem)",
              fontWeight: 300, lineHeight: 1.05,
              color: "#F5F3EE", marginBottom: "1.5rem",
              textAlign: "center",
              animation: "heroFade 0.6s ease 0.1s both",
              textShadow: "0 2px 20px rgba(0,0,0,0.5)",
            }}
          >
            <span style={{ display: "block" }}>{l.h1a}</span>
            <span style={{ display: "block" }}>{l.h1b}</span>
            <em style={{
              display: "block", fontStyle: "italic",
              background: "linear-gradient(90deg, #C9A84C, #f0d070, #C9A84C)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shimmer 3s linear infinite",
            }}>
              {l.h1c}
            </em>
          </h1>

          {/* Sub */}
          <p style={{
            fontFamily: l.font, fontSize: "16px",
            lineHeight: 1.7, color: "#D0CEC9",
            marginBottom: "0.6rem",
            textAlign: "center",
            animation: "heroFade 0.6s ease 0.2s both",
            textShadow: "0 1px 10px rgba(0,0,0,0.5)",
          }}>
            {l.sub}
          </p>

          {/* Hint */}
          <p style={{
            fontFamily: l.font, fontSize: "13px",
            color: "#7a7a8a", marginBottom: "2.8rem",
            textAlign: "center",
            animation: "heroFade 0.6s ease 0.25s both",
          }}>
            💬 {l.hint}
          </p>

          {/* CTAs */}
          <div
            className="hero-ctas"
            style={{
              display: "flex", gap: "1rem", flexWrap: "wrap",
              marginBottom: "4.5rem",
              justifyContent: "center",
              animation: "heroFade 0.6s ease 0.3s both",
            }}
          >
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-primary"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.6rem",
                padding: "1rem 2.2rem",
                background: "#C9A84C", color: "#04040A",
                fontFamily: l.font, fontSize: "13px", fontWeight: 700,
                letterSpacing: isRTL ? "0.02em" : "0.1em",
                textTransform: isRTL ? "none" : "uppercase",
                textDecoration: "none", border: "none",
              }}
            >
              ✦ {l.cta1}
            </a>

            <a
              href="#portfolio"
              className="hero-cta-secondary"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                padding: "1rem 1.8rem",
                background: "rgba(4,4,10,0.4)", color: "#F5F3EE",
                fontFamily: l.font, fontSize: "13px",
                letterSpacing: isRTL ? "0.02em" : "0.1em",
                textTransform: isRTL ? "none" : "uppercase",
                textDecoration: "none",
                border: "1px solid rgba(245,243,238,0.25)",
                backdropFilter: "blur(8px)",
              }}
            >
              {l.cta2} →
            </a>
          </div>

          {/* Stats */}
          <div
            className="hero-stats"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1px",
              background: "rgba(201,168,76,0.15)",
              animation: "heroFade 0.6s ease 0.4s both",
              maxWidth: "680px",
              margin: "0 auto",
            }}
          >
            {l.stats.map((s, i) => (
              <div
                key={i}
                className="stat-card"
                style={{
                  background: "rgba(4,4,10,0.82)",
                  padding: "1.4rem 0.8rem",
                  textAlign: "center",
                  border: "1px solid rgba(201,168,76,0.1)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "2.2rem", fontWeight: 300,
                  color: "#C9A84C", lineHeight: 1,
                  marginBottom: "0.4rem",
                }}>
                  {s.value}
                </div>
                <div style={{
                  fontFamily: l.font, fontSize: "12px",
                  letterSpacing: isRTL ? "0.03em" : "0.08em",
                  textTransform: isRTL ? "none" : "uppercase",
                  color: "#6a6a7a",
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: "1.5rem", left: "50%",
          transform: "translateX(-50%)",
          display: "flex", flexDirection: "column",
          alignItems: "center", gap: "0.4rem",
          zIndex: 4,
          animation: "heroFade 0.6s ease 0.8s both",
        }}>
          <span style={{
            fontFamily: l.font, fontSize: "10px",
            letterSpacing: "0.2em", textTransform: "uppercase",
            color: "#3a3a4a",
          }}>
            scroll
          </span>
          <div style={{
            width: "1px", height: "35px",
            background: "linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)",
            animation: "scrollAnim 1.5s ease infinite",
          }} />
        </div>

        {/* Bottom border */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)",
          zIndex: 4,
        }} />
      </section>
    </>
  );
}