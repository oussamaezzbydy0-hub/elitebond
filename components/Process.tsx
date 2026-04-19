"use client";
import { useLang } from "@/lib/LanguageContext";

const t = {
  fr: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "Nos Prestations",
    title: "Des Solutions Facade ",
    titleEm: "Completes",
    sub: "De la conception a la pose — tout sous un seul toit.",
    services: [
      {
        icon: "🏗️",
        title: "Facade Commerciale",
        desc: "Habillage complet de vos commerces, agences, showrooms et restaurants. Design sur-mesure selon votre identite visuelle et votre budget.",
        tags: ["Magasins", "Pharmacies", "Banques", "Restaurants"],
      },
      {
        icon: "🏢",
        title: "Bardage Batiment",
        desc: "Isolation thermique et esthetique premium pour immeubles, villas et residences. Finitions mat, brillant, brosse, bois ou pierre.",
        tags: ["Promoteurs", "Syndics", "Villas", "Residences"],
      },
      {
        icon: "🪧",
        title: "Signaletique & Enseignes",
        desc: "Lettres decoupees, caissons lumineux, panneaux directionnels. Fabrication et pose en atelier propre.",
        tags: ["Centres commerciaux", "Zones industrielles", "Franchises"],
      },
      {
        icon: "✏️",
        title: "Design 3D Offert",
        desc: "Avant tout devis, nous creons une simulation 3D realiste de votre facade. Vous validez. Nous fabriquons. Resultat en 24h sur WhatsApp.",
        tags: ["Sans engagement", "Livre en 24h", "WhatsApp"],
        highlight: true,
      },
      {
        icon: "🔧",
        title: "Maintenance & Conception",
        desc: "6 mois de garantie installation + service apres-vente reactif. Conception personnalisee selon vos besoins.",
        tags: ["Garantie 6 mois", "Intervention rapide", "SAV inclus"],
      },
      {
        icon: "🏭",
        title: "Atelier & Fabrication",
        desc: "Notre atelier est reel et visitable. Venez voir la qualite de nos decoupes, nos machines et nos standards avant de signer.",
        tags: ["Visitable sur RDV", "Decoupe CNC", "Qualite controlee"],
      },
      {
        icon: "📐",
        title: "Conception & Devis",
        desc: "Etude technique complete de votre projet facade. Plans de conception, calcul des quantites, selection des materiaux et validation avant fabrication.",
        tags: ["Etude technique", "Plans detailles", "Calcul quantites"],
      },
    ],
    cta: "Obtenir mon Devis Gratuit",
  },
  en: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "Our Services",
    title: "Complete Facade ",
    titleEm: "Solutions",
    sub: "From design to installation — everything under one roof.",
    services: [
      {
        icon: "🏗️",
        title: "Commercial Facade",
        desc: "Complete cladding for shops, agencies, showrooms and restaurants. Custom design tailored to your brand and budget.",
        tags: ["Shops", "Pharmacies", "Banks", "Restaurants"],
      },
      {
        icon: "🏢",
        title: "Building Cladding",
        desc: "Thermal insulation and premium aesthetics for buildings, villas and residences. Matte, glossy, brushed, wood or stone finishes.",
        tags: ["Developers", "Syndicates", "Villas", "Residences"],
      },
      {
        icon: "🪧",
        title: "Signage & Signs",
        desc: "Cut letters, light boxes, directional panels. Manufactured and installed in our clean workshop.",
        tags: ["Shopping centers", "Industrial zones", "Franchises"],
      },
      {
        icon: "✏️",
        title: "Free 3D Design",
        desc: "Before any quote, we create a realistic 3D simulation of your facade. You validate. We manufacture. Result in 24h on WhatsApp.",
        tags: ["No commitment", "Delivered in 24h", "WhatsApp"],
        highlight: true,
      },
      {
        icon: "🔧",
        title: "Maintenance & Design",
        desc: "6-month installation warranty + responsive after-sales service. Custom design according to your needs.",
        tags: ["6-month warranty", "Fast response", "SAV included"],
      },
      {
        icon: "🏭",
        title: "Workshop & Fabrication",
        desc: "Our workshop is real and visitable. Come see the quality of our cuts, machines and standards before signing.",
        tags: ["Visitable by appointment", "CNC cutting", "Quality controlled"],
      },
      {
        icon: "📐",
        title: "Conception & Devis",
        desc: "Complete technical study of your facade project. Design plans, quantity calculation, material selection and validation before fabrication.",
        tags: ["Technical study", "Detailed plans", "Quantity calculation"],
      },
    ],
    cta: "Get My Free Quote",
  },
  ar: {
    dir: "rtl" as const, font: "'Montserrat', sans-serif",
    eyebrow: "خدماتنا",
    title: "حلول واجهات ",
    titleEm: "متكاملة",
    sub: "من التصميم إلى التركيب — كل شيء تحت سقف واحد.",
    services: [
      {
        icon: "🏗️",
        title: "واجهات تجارية",
        desc: "تغليف كامل للمحلات والوكالات والمعارض والمطاعم. تصميم مخصص حسب هويتك البصرية وميزانيتك.",
        tags: ["محلات", "صيدليات", "بنوك", "مطاعم"],
      },
      {
        icon: "🏢",
        title: "بردة المباني",
        desc: "عزل حراري وجماليات فاخرة للعمارات والفلل والمجمعات السكنية.",
        tags: ["المطورون", "النقابات", "الفلل", "المجمعات"],
      },
      {
        icon: "🪧",
        title: "اللافتات والإشارات",
        desc: "حروف مقطوعة، صناديق إضاءة، لوحات توجيهية. تصنيع وتركيب في ورشة نظيفة.",
        tags: ["مراكز تجارية", "مناطق صناعية", "الامتيازات"],
      },
      {
        icon: "✏️",
        title: "تصميم 3D مجاني",
        desc: "قبل أي عرض أسعار، نصنع محاكاة ثلاثية الأبعاد لواجهتك. تعتمد التصميم. نحن ننفذ. النتيجة في 24 ساعة.",
        tags: ["بدون التزام", "خلال 24 ساعة", "واتساب"],
        highlight: true,
      },
      {
        icon: "🔧",
        title: "الصيانة والتصميم",
        desc: "ضمان تركيب 6 أشهر + خدمة ما بعد البيع السريعة. تصميم مخصص حسب احتياجاتك.",
        tags: ["ضمان 6 أشهر", "تدخل سريع", "خدمة شاملة"],
      },
      {
        icon: "🏭",
        title: "الورشة والتصنيع",
        desc: "ورشتنا حقيقية ومفتوحة للزيارة. تعال وشاهد جودة قطعنا وآلاتنا قبل التوقيع.",
        tags: ["زيارة بموعد", "قطع CNC", "جودة مراقبة"],
      },
      {
        icon: "📐",
        title: "الدراسة والتسعير",
        desc: "دراسة تقنية كاملة لمشروع واجهتك. خطط التصميم، حساب الكميات، اختيار المواد والتحقق قبل التصنيع.",
        tags: ["دراسة تقنية", "خطط مفصلة", "حساب الكميات"],
      },
    ],
    cta: "احصل على عرض سعر مجاني",
  },
};

export default function Process() {
  const { lang } = useLang();
  const l = t[lang];
  const isRTL = l.dir === "rtl";
  const WA = "https://wa.me/212687157634?text=Bonjour%20EliteBond%2C%20je%20souhaite%20un%20devis%20gratuit.";

  return (
    <>
      <style>{`
        .service-card {
          transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
          cursor: default;
          opacity: 0;
          animation: fadeUp 0.5s ease forwards;
        }
        .service-card:hover {
          border-color: rgba(201,168,76,0.45) !important;
          transform: translateY(-6px);
          background: #141418 !important;
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }
        .service-card:hover .service-title { color: #C9A84C !important; }
        .highlight-card { animation: borderGlow 3s ease infinite, fadeUp 0.5s ease forwards !important; }
        .service-tag { transition: all 0.2s ease; }
        .service-tag:hover {
          background: rgba(201,168,76,0.12) !important;
          color: #C9A84C !important;
          border-color: rgba(201,168,76,0.3) !important;
        }
        .process-cta {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .process-cta:hover {
          background: #d4aa4a !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(201,168,76,0.3);
        }
        @media (max-width: 900px) {
          .services-grid { grid-template-columns: 1fr 1fr !important; }
          section[id="process"] { padding: 5rem 1.5rem !important; }
        }
        @media (max-width: 600px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <section
        id="process"
        dir={l.dir}
        style={{
          background: "#07070F",
          padding: "7rem 4rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)",
        }} />

        <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>

          <div style={{
            display: "flex", alignItems: "center", gap: "1rem",
            marginBottom: "1rem",
            flexDirection: isRTL ? "row-reverse" : "row",
          }}>
            <span style={{ display: "block", width: "30px", height: "1px", background: "#C9A84C" }} />
            <span style={{
              fontFamily: l.font, fontSize: "13px",
              letterSpacing: isRTL ? "0.05em" : "0.35em",
              textTransform: "uppercase", color: "#C9A84C",
            }}>
              {l.eyebrow}
            </span>
          </div>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2rem, 3.5vw, 3rem)",
            fontWeight: 300, color: "#F5F3EE",
            marginBottom: "0.8rem",
            textAlign: isRTL ? "right" : "left",
          }}>
            {l.title}
            <em style={{ fontStyle: "italic", color: "#C9A84C" }}>{l.titleEm}</em>
          </h2>

          <p style={{
            fontFamily: l.font, fontSize: "14px",
            color: "#6a6a6a", marginBottom: "3.5rem",
            textAlign: isRTL ? "right" : "left",
          }}>
            {l.sub}
          </p>

          <div
            className="services-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1px",
              background: "rgba(201,168,76,0.06)",
              marginBottom: "3rem",
            }}
          >
            {l.services.map((s, i) => (
              <div
                key={i}
                className={`service-card ${(s as any).highlight ? "highlight-card" : ""}`}
                style={{
                  background: (s as any).highlight ? "#0d0d12" : "#09090F",
                  padding: "2rem 1.5rem",
                  border: (s as any).highlight
                    ? "1px solid rgba(201,168,76,0.3)"
                    : "1px solid rgba(201,168,76,0.04)",
                  position: "relative",
                  animationDelay: `${i * 0.08}s`,
                }}
              >
                {(s as any).highlight && (
                  <div style={{
                    position: "absolute", top: "0.8rem",
                    right: isRTL ? "auto" : "0.8rem",
                    left: isRTL ? "0.8rem" : "auto",
                    fontFamily: l.font, fontSize: "12px",
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    color: "#04040A", background: "#C9A84C",
                    padding: "0.2rem 0.5rem",
                  }}>
                    {lang === "ar" ? "مجاني" : lang === "en" ? "Free" : "Offert"}
                  </div>
                )}

                <div style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>{s.icon}</div>

                <h3
                  className="service-title"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.15rem", fontWeight: 400,
                    color: (s as any).highlight ? "#C9A84C" : "#F5F3EE",
                    marginBottom: "0.7rem",
                    textAlign: isRTL ? "right" : "left",
                    transition: "color 0.3s ease",
                  }}
                >
                  {s.title}
                </h3>

                <p style={{
                  fontFamily: l.font, fontSize: "14px",
                  lineHeight: 1.7, color: "#7a7a7a",
                  marginBottom: "1.2rem",
                  textAlign: isRTL ? "right" : "left",
                }}>
                  {s.desc}
                </p>

                <div style={{
                  display: "flex", flexWrap: "wrap", gap: "0.35rem",
                  justifyContent: isRTL ? "flex-end" : "flex-start",
                }}>
                  {s.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="service-tag"
                      style={{
                        fontFamily: l.font, fontSize: "12px",
                        color: "#4a4a4a",
                        background: "rgba(201,168,76,0.04)",
                        border: "1px solid rgba(201,168,76,0.08)",
                        padding: "0.18rem 0.5rem",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: isRTL ? "right" : "left" }}>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="process-cta"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.6rem",
                padding: "1rem 2rem",
                background: "#C9A84C", color: "#04040A",
                fontFamily: l.font,
                fontSize: isRTL ? "0.85rem" : "13px",
                fontWeight: 700,
                letterSpacing: isRTL ? "0.02em" : "0.12em",
                textTransform: isRTL ? "none" : "uppercase",
                textDecoration: "none",
              }}
            >
              {l.cta}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

