"use client";
import { useState } from "react";
import { useLang } from "@/lib/LanguageContext";

const t = {
  fr: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "Temoignages Clients",
    title: "Ce que Disent ",
    titleEm: "Nos Clients",
    sub: "Des professionnels marocains qui nous ont fait confiance.",
    testimonials: [
      {
        name: "Moustafa",
        role: "Client EliteBond",
        city: "MARRAKECH",
        stars: 5,
        text: "Franchement, un travail impeccable livre dans les delais convenus. Les gars sont au top, chapeau a toute l equipe.",
        project: "Facade Commerciale",
      },
      {
        name: "Amine",
        role: "Client EliteBond",
        city: "CASA BLANCA",
        stars: 5,
        text: "Merci a EliteBond et a tout le staff. Un travail propre et un design vraiment professionnel. Qu Allah leur donne la sante.",
        project: "Design & Pose",
      },
      {
        name: "Youness",
        role: "Gerant de Commerce",
        city: "EL JADIDA",
        stars: 5,
        text: "Je leur ai envoye le design le soir, le lendemain ils m ont envoye leur proposition. Ils m ont donne le delai, j ai patiente et franchement je ne regrette pas.",
        project: "Facade & Signage",
      },
      {
        name: "Salma",
        role: "Proprietaire de Local",
        city: "RABAT",
        stars: 5,
        text: "Ce qu on a vu dans le design 3D, on l a vu exactement devant nous dans la realite. C est impressionnant.",
        project: "Facade Alucobond",
      },
      {
        name: "Rachid",
        role: "Gerant de Commerce",
        city: "TAROUDANT",
        stars: 5,
        text: "J avais un probleme de budget mais Si Radouane a trouve la solution tout en preservant la qualite du design. Qu Allah leur facilite les choses.",
        project: "Facade & Design",
      },
      {
        name: "Rachid",
        role: "Entrepreneur",
        city: "AGADIR",
        stars: 5,
        text: "Ils ont fait notre local, nos cartes de visite, nos flyers et meme notre site web a un prix raisonnable. Ca a vraiment augmente la valeur de notre commerce et nos clients adorent le resultat.",
        project: "Pack Complet — Local + Identite Visuelle",
      },
    ],
    trust: [
      { value: "+157", label: "Projets livres" },
      { value: "98%", label: "Clients satisfaits" },
      { value: "20", label: "Ans garantie Alucobond" },
      { value: "10+", label: "Villes au Maroc" },
    ],
  },
  en: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "Client Testimonials",
    title: "What Our ",
    titleEm: "Clients Say",
    sub: "Moroccan professionals who trusted us with their projects.",
    testimonials: [
      {
        name: "Moustafa",
        role: "EliteBond Client",
        city: "MARRAKECH",
        stars: 5,
        text: "Honestly, flawless work delivered on time as agreed. These guys are top-notch, hats off to the whole team.",
        project: "Commercial Facade",
      },
      {
        name: "Amine",
        role: "EliteBond Client",
        city: "CASA BLANCA",
        stars: 5,
        text: "Thank you to EliteBond and all the staff. Clean work and a truly professional design. May God bless them.",
        project: "Design & Installation",
      },
      {
        name: "Youness",
        role: "Business Owner",
        city: "EL JADIDA",
        stars: 5,
        text: "I sent them the design in the evening, the next day they sent me their proposal. They gave me the timeline, I waited and honestly I have zero regrets.",
        project: "Facade & Signage",
      },
      {
        name: "Salma",
        role: "Shop Owner",
        city: "RABAT",
        stars: 5,
        text: "What we saw in the 3D design, we saw it exactly in real life in front of us. Truly impressive.",
        project: "Alucobond Facade",
      },
      {
        name: "SAID",
        role: "Business Owner",
        city: "TAROUDANT",
        stars: 5,
        text: "I had a budget issue but Si Radouane found the solution while keeping the design quality intact. May God make it easy for them.",
        project: "Facade & Design",
      },
      {
        name: "Rachid",
        role: "Entrepreneur",
        city: "AGADIR",
        stars: 5,
        text: "They handled our shopfront, business cards, flyers and even our website at a reasonable price. It genuinely increased the value of our business and clients love the result.",
        project: "Full Pack — Shopfront + Visual Identity",
      },
    ],
    trust: [
      { value: "+157", label: "Projects delivered" },
      { value: "98%", label: "Satisfied clients" },
      { value: "20", label: "Year Alucobond warranty" },
      { value: "10+", label: "Cities in Morocco" },
    ],
  },
  ar: {
    dir: "rtl" as const, font: "'Cairo', sans-serif",
    eyebrow: "آراء العملاء",
    title: "ماذا يقول ",
    titleEm: "عملاؤنا",
    sub: "مغاربة وثقوا بنا في مشاريعهم.",
    testimonials: [
      {
        name: "مصطفى",
        role: "عميل إليت بوند",
        city: "مراكش",
        stars: 5,
        text: "صراحة خدمة نظيفة في الوقت المتفق عليه. الشباب في مستوى عالٍ، تحية كبيرة للفريق كامل.",
        project: "واجهة تجارية",
      },
      {
        name: "أمين",
        role: "عميل إليت بوند",
        city:"الدار البيضاء",
        stars: 5,
        text: "شكراً لإليت بوند وللطاقم بأكمله. خدمة نظيفة وتصميم احترافي بحق. الله يعطيهم الصحة.",
        project: "تصميم وتركيب",
      },
      {
        name: "يونس",
        role: "صاحب محل تجاري",
        city:    "الجديدة",
        stars: 5,
        text: "بعثت ليهم التصميم في المساء، من الغد بعثوا لي مقترحهم. أعطوني الموعد، صبرت وما ندمتش صراحة.",
        project: "واجهة ولافتات",
      },
      {
        name: "سلمى",
        role: "صاحبة محل",
         city: "الرباط",
        stars: 5,
        text: "الحمد لله، اللي شفناه في الـ 3D شفناه قدامنا في الواقع بالضبط. شيء يبهر الواحد.",
        project: "واجهة ألوكوبوند",
      },
      {
        name: "سعيد",
        role: "صاحب تجارة",
        city: "تارودانت ا",
        stars: 5,
        text: "كان عندي مشكل في الميزانية لكن الحمد لله سي رضوان لقا لي الحل مع الحفاظ على جودة التصميم. الله ييسر ليهم.",
        project: "واجهة وتصميم",
      },
      {
        name: "رشيد",
        role: "صاحب محل",
        city: "اكادير",
        stars: 5,
        text: "خدمو لينا المحل وكارطات الويزيت والفلايرز وحتى الموقع الإلكتروني بثمن معقول. هذا زاد من قيمة محلنا والعملاء عجبهم الحل.",
        project: "باقة كاملة — محل + هوية بصرية",
      },
    ],
    trust: [
      { value: "+50", label: "مشروع منجز" },
      { value: "98%", label: "عملاء راضون" },
      { value: "20", label: "سنة ضمان ألوكوبوند" },
      { value: "10+", label: "مدن في المغرب" },
    ],
  },
};

export default function Testimonials() {
  const { lang } = useLang();
  const l = t[lang];
  const isRTL = l.dir === "rtl";
  const [active, setActive] = useState(0);

  const next = () => setActive(i => (i + 1) % l.testimonials.length);
  const prev = () => setActive(i => (i - 1 + l.testimonials.length) % l.testimonials.length);

  const visible = [
    l.testimonials[active],
    l.testimonials[(active + 1) % l.testimonials.length],
    l.testimonials[(active + 2) % l.testimonials.length],
  ];

  return (
    <>
      <style>{`
        .testi-card {
          transition: all 0.35s ease;
        }
        .testi-card:hover {
          border-color: rgba(201,168,76,0.4) !important;
          transform: translateY(-5px);
          background: #141418 !important;
        }
        .nav-btn {
          transition: all 0.25s ease;
        }
        .nav-btn:hover {
          background: rgba(201,168,76,0.15) !important;
          border-color: rgba(201,168,76,0.5) !important;
          color: #C9A84C !important;
        }
        .stat-item {
          transition: all 0.3s ease;
        }
        .stat-item:hover {
          border-color: rgba(201,168,76,0.3) !important;
          transform: translateY(-3px);
        }
        @media (max-width: 900px) {
          .testi-grid { grid-template-columns: 1fr !important; }
          .trust-grid { grid-template-columns: repeat(2,1fr) !important; }
          section[id="testimonials"] { padding: 5rem 1.5rem !important; }
        }
        @media (min-width: 600px) and (max-width: 900px) {
          .testi-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>

      <section
        id="testimonials"
        dir={l.dir}
        style={{
          background: "#06060E",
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
              letterSpacing: "0.35em", textTransform: "uppercase", color: "#C9A84C",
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
            color: "#6a6a6a", marginBottom: "3rem",
            textAlign: isRTL ? "right" : "left",
          }}>
            {l.sub}
          </p>

          <div
            className="testi-grid"
            key={active}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1.5rem",
              marginBottom: "2.5rem",
              animation: "fadeIn 0.4s ease",
            }}
          >
            {visible.map((testi, i) => (
              <div
                key={i}
                className="testi-card"
                style={{
                  background: "#0d0d12",
                  border: "1px solid rgba(201,168,76,0.1)",
                  padding: "2rem",
                  position: "relative",
                  animation: "fadeUp 0.4s ease both",
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                <div style={{
                  position: "absolute", top: "1rem",
                  right: isRTL ? "auto" : "1.5rem",
                  left: isRTL ? "1.5rem" : "auto",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "4rem", lineHeight: 1,
                  color: "rgba(201,168,76,0.08)", fontWeight: 700,
                }}>
                  "
                </div>

                <div style={{ marginBottom: "1rem", display: "flex", gap: "0.2rem" }}>
                  {Array.from({ length: testi.stars }).map((_, j) => (
                    <span key={j} style={{ color: "#C9A84C", fontSize: "14px" }}>★</span>
                  ))}
                </div>

                <p style={{
                  fontFamily: l.font, fontSize: "14px",
                  lineHeight: 1.8, color: "#9a9a9a",
                  marginBottom: "1.5rem", fontStyle: "italic",
                  textAlign: isRTL ? "right" : "left",
                }}>
                  "{testi.text}"
                </p>

                <div style={{
                  height: "1px",
                  background: "linear-gradient(90deg, rgba(201,168,76,0.2), transparent)",
                  marginBottom: "1.2rem",
                }} />

                <div style={{
                  display: "flex", alignItems: "center", gap: "0.8rem",
                  flexDirection: isRTL ? "row-reverse" : "row",
                }}>
                  <div style={{
                    width: "40px", height: "40px",
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.1rem", color: "#C9A84C", flexShrink: 0,
                  }}>
                    {testi.name.charAt(0)}
                  </div>
                  <div style={{ textAlign: isRTL ? "right" : "left" }}>
                    <div style={{
                      fontFamily: l.font, fontSize: "14px",
                      fontWeight: 600, color: "#F5F3EE",
                    }}>
                      {testi.name}
                    </div>
                    <div style={{
                      fontFamily: l.font, fontSize: "12px",
                      color: "#6a6a6a", marginTop: "0.15rem",
                    }}>
                      {testi.role} — {testi.city}
                    </div>
                    <div style={{
                      fontFamily: l.font, fontSize: "12px",
                      color: "#C9A84C", marginTop: "0.1rem",
                    }}>
                      {testi.project}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            display: "flex", alignItems: "center", gap: "1rem",
            justifyContent: isRTL ? "flex-end" : "flex-start",
            marginBottom: "4rem",
          }}>
            <button onClick={isRTL ? next : prev} className="nav-btn" style={{
              width: "40px", height: "40px", background: "transparent",
              border: "1px solid rgba(201,168,76,0.2)",
              color: "#6a6a6a", cursor: "pointer", fontSize: "1rem",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {isRTL ? "→" : "←"}
            </button>

            <div style={{ display: "flex", gap: "0.5rem" }}>
              {l.testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  style={{
                    width: i === active ? "24px" : "6px",
                    height: "6px",
                    background: i === active ? "#C9A84C" : "rgba(201,168,76,0.2)",
                    border: "none", cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>

            <button onClick={isRTL ? prev : next} className="nav-btn" style={{
              width: "40px", height: "40px", background: "transparent",
              border: "1px solid rgba(201,168,76,0.2)",
              color: "#6a6a6a", cursor: "pointer", fontSize: "1rem",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {isRTL ? "←" : "→"}
            </button>
          </div>

          <div
            className="trust-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1px",
              background: "rgba(201,168,76,0.06)",
            }}
          >
            {l.trust.map((s, i) => (
              <div
                key={i}
                className="stat-item"
                style={{
                  background: "#06060E",
                  padding: "2rem 1rem", textAlign: "center",
                  border: "1px solid rgba(201,168,76,0.06)",
                }}
              >
                <div style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "2.5rem", fontWeight: 300,
                  color: "#C9A84C", lineHeight: 1, marginBottom: "0.5rem",
                }}>
                  {s.value}
                </div>
                <div style={{
                  fontFamily: l.font, fontSize: "12px",
                  letterSpacing: "0.1em", textTransform: "uppercase", color: "#5a5a5a",
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}