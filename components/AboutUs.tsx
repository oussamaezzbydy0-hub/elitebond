"use client";
import { useLang } from "@/lib/LanguageContext";

const t = {
  fr: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "A Propos",
    title: "Qui ",
    titleEm: "Sommes-Nous ?",
    sub: "EliteBond — votre partenaire de confiance pour les facades Alucobond au Maroc.",
    about: {
      title: "Notre Histoire",
      text: "EliteBond est une entreprise marocaine specialisee dans la conception, la fabrication et l installation de facades en Alucobond. Avec plus de 157 projets livres dans 10 villes du Maroc, nous sommes devenus une reference dans le domaine des facades premium. Notre equipe vous accompagne de la premiere esquisse jusqu a la pose finale.",
    },
    why: {
      title: "Pourquoi l Alucobond ?",
      text: "L ALUCOBOND est le panneau composite aluminium de reference mondiale. Il offre une duree de vie exceptionnelle, une resistance aux intemperies et aux UV. Apres de nombreuses annees d utilisation, les composants peuvent etre facilement recycles. Une facade en ALUCOBOND est un investissement durable qui valorise votre patrimoine.",
    },
    values: [
      { icon: "trophy", title: "Excellence", desc: "Nous utilisons exclusivement l Alucobond original certifie, jamais d imitation." },
      { icon: "clock", title: "Ponctualite", desc: "Chaque projet a un planning ecrit. Vos delais sont notre engagement." },
      { icon: "wrench", title: "Garantie", desc: "6 mois de garantie installation + 6 mois de maintenance inclus." },
      { icon: "pencil", title: "Design Gratuit", desc: "Design 3D offert avant tout engagement. Vous validez, nous fabriquons." },
      { icon: "factory", title: "Atelier Propre", desc: "Visitez notre atelier sur RDV et constatez notre niveau d exigence." },
      { icon: "pin", title: "Partout au Maroc", desc: "Agadir, Casablanca, Marrakech, Rabat, Tanger et plus encore." },
    ],
    specs: [
      { value: "157", label: "Projets livres" },
      { value: "20", label: "Ans garantie couleur" },
      { value: "10+", label: "Villes au Maroc" },
      { value: "24h", label: "Design 3D gratuit" },
    ],
    cta: "Obtenir mon Design 3D Gratuit",
  },
  en: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "About Us",
    title: "Who ",
    titleEm: "Are We?",
    sub: "EliteBond — your trusted partner for Alucobond facades in Morocco.",
    about: {
      title: "Our Story",
      text: "EliteBond is a Moroccan company specialized in the design, fabrication and installation of Alucobond facades. With over 157 projects delivered in 10 Moroccan cities, we have become a reference in premium facades. Our team accompanies you from the first sketch to the final installation.",
    },
    why: {
      title: "Why Alucobond?",
      text: "ALUCOBOND is the world reference aluminum composite panel. It offers exceptional durability, resistance to weather and UV. After many years of use, components can be easily recycled. An ALUCOBOND facade is a lasting investment that enhances your property value.",
    },
    values: [
      { icon: "trophy", title: "Excellence", desc: "We exclusively use certified original Alucobond, never imitations." },
      { icon: "clock", title: "Punctuality", desc: "Every project has a written schedule. Your deadlines are our commitment." },
      { icon: "wrench", title: "Warranty", desc: "6 months installation warranty + 6 months maintenance included." },
      { icon: "pencil", title: "Free Design", desc: "Free 3D design before any commitment. You validate, we manufacture." },
      { icon: "factory", title: "Clean Workshop", desc: "Visit our workshop by appointment and see our quality standards." },
      { icon: "pin", title: "All Morocco", desc: "Agadir, Casablanca, Marrakech, Rabat, Tanger and more." },
    ],
    specs: [
      { value: "157", label: "Projects delivered" },
      { value: "20", label: "Year color warranty" },
      { value: "10+", label: "Cities in Morocco" },
      { value: "24h", label: "Free 3D design" },
    ],
    cta: "Get My Free 3D Design",
  },
  ar: {
    dir: "rtl" as const, font: "'Amiri', serif",
    eyebrow: "من نحن",
    title: "تعرف ",
    titleEm: "علينا",
    sub: "اليت بوند — شريكك الموثوق للواجهات الالوكوبوند بالمغرب.",
    about: {
      title: "قصتنا",
      text: "اليت بوند شركة مغربية متخصصة في تصميم وتصنيع وتركيب واجهات الالوكوبوند. باكثر من 157 مشروع منجز في 10 مدن مغربية، اصبحنا مرجعا في مجال الواجهات الفاخرة. فريقنا يرافقكم من اول رسم حتى التركيب النهائي.",
    },
    why: {
      title: "لماذا الالوكوبوند؟",
      text: "الالوكوبوند هو لوح الالومنيوم المركب الاول عالميا. يوفر عمرا استثنائيا ومقاومة للعوامل الجوية والاشعة فوق البنفسجية. بعد سنوات من الاستخدام، يمكن اعادة تدوير مكوناته بسهولة. واجهة الوكوبوند استثمار دائم يرفع قيمة ممتلكاتك.",
    },
    values: [
      { icon: "trophy", title: "التميز", desc: "نستخدم حصريا الالوكوبوند الاصلي المعتمد، ولا غيره ابدا." },
      { icon: "clock", title: "الالتزام بالمواعيد", desc: "كل مشروع له جدول زمني مكتوب. مواعيدكم التزامنا." },
      { icon: "wrench", title: "الضمان", desc: "6 اشهر ضمان تركيب + 6 اشهر صيانة مشمولة." },
      { icon: "pencil", title: "تصميم مجاني", desc: "تصميم 3D مجاني قبل اي التزام. تعتمدون، نحن ننفذ." },
      { icon: "factory", title: "ورشة نظيفة", desc: "زوروا ورشتنا بموعد وشاهدوا مستوى جودتنا." },
      { icon: "pin", title: "في كل المغرب", desc: "اكادير، الدار البيضاء، مراكش، الرباط، طنجة وغيرها." },
    ],
    specs: [
      { value: "157", label: "مشروع منجز" },
      { value: "20", label: "سنة ضمان اللون" },
      { value: "10+", label: "مدن في المغرب" },
      { value: "24h", label: "تصميم 3D مجاني" },
    ],
    cta: "احصل على تصميم 3D مجاني",
  },
};

const iconMap: Record<string, string> = {
  trophy: "🏆",
  clock: "⏱️",
  wrench: "🔧",
  pencil: "✏️",
  factory: "🏭",
  pin: "📍",
};

export default function AboutUs() {
  const { lang } = useLang();
  const l = t[lang];
  const isRTL = l.dir === "rtl";
  const WA = "https://wa.me/212687157634?text=Bonjour%20EliteBond%2C%20je%20souhaite%20un%20design%203D%20gratuit.";

  return (
    <>
      <style>{`
        .value-card { transition: all 0.35s ease; }
        .value-card:hover {
          border-color: rgba(201,168,76,0.4) !important;
          transform: translateY(-5px);
          background: #0f0f14 !important;
        }
        .about-cta { transition: all 0.3s ease; }
        .about-cta:hover {
          background: #d4aa4a !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(201,168,76,0.3);
        }
        .spec-item { transition: all 0.3s ease; }
        .spec-item:hover { border-color: rgba(201,168,76,0.3) !important; transform: translateY(-3px); }
        @media (max-width: 900px) {
          .about-cols { grid-template-columns: 1fr !important; }
          .values-grid { grid-template-columns: 1fr 1fr !important; }
          .specs-row { grid-template-columns: repeat(2,1fr) !important; }
          section[id="about"] { padding: 5rem 1.5rem !important; }
        }
        @media (max-width: 600px) {
          .values-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <section
        id="about"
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

          {/* Eyebrow */}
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

          {/* Title */}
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
            color: "#6a6a6a", marginBottom: "4rem",
            textAlign: isRTL ? "right" : "left",
          }}>
            {l.sub}
          </p>

          {/* About + Why */}
          <div className="about-cols" style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: "2rem", marginBottom: "4rem",
          }}>
            <div style={{
              background: "#0a0a12",
              border: "1px solid rgba(201,168,76,0.1)",
              padding: "2.5rem",
            }}>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🏢</div>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.5rem", fontWeight: 300,
                color: "#C9A84C", marginBottom: "1rem",
                textAlign: isRTL ? "right" : "left",
              }}>
                {l.about.title}
              </h3>
              <p style={{
                fontFamily: l.font, fontSize: "14px",
                lineHeight: 1.9, color: "#8a8a9a",
                textAlign: isRTL ? "right" : "left",
                margin: 0,
              }}>
                {l.about.text}
              </p>
            </div>

            <div style={{
              background: "#0a0a12",
              border: "1px solid rgba(201,168,76,0.1)",
              padding: "2.5rem",
            }}>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>⚡</div>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.5rem", fontWeight: 300,
                color: "#C9A84C", marginBottom: "1rem",
                textAlign: isRTL ? "right" : "left",
              }}>
                {l.why.title}
              </h3>
              <p style={{
                fontFamily: l.font, fontSize: "14px",
                lineHeight: 1.9, color: "#8a8a9a",
                textAlign: isRTL ? "right" : "left",
                margin: 0,
              }}>
                {l.why.text}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="specs-row" style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1px", background: "rgba(201,168,76,0.08)",
            marginBottom: "4rem",
          }}>
            {l.specs.map((s, i) => (
              <div key={i} className="spec-item" style={{
                background: "#06060E", padding: "2rem 1rem",
                textAlign: "center", border: "1px solid rgba(201,168,76,0.06)",
              }}>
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

          {/* Values */}
          <div className="values-grid" style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem", marginBottom: "4rem",
          }}>
            {l.values.map((v, i) => (
              <div key={i} className="value-card" style={{
                background: "#09090F",
                border: "1px solid rgba(201,168,76,0.08)",
                padding: "2rem 1.5rem",
              }}>
                <div style={{ fontSize: "1.8rem", marginBottom: "0.8rem" }}>
                  {iconMap[v.icon]}
                </div>
                <h4 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.2rem", fontWeight: 400,
                  color: "#C9A84C", marginBottom: "0.6rem",
                  textAlign: isRTL ? "right" : "left",
                }}>
                  {v.title}
                </h4>
                <p style={{
                  fontFamily: l.font, fontSize: "13px",
                  lineHeight: 1.7, color: "#6a6a7a",
                  textAlign: isRTL ? "right" : "left",
                  margin: 0,
                }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: "center" }}>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="about-cta"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.6rem",
                padding: "1rem 2.5rem",
                background: "#C9A84C", color: "#04040A",
                fontFamily: l.font, fontSize: "13px", fontWeight: 700,
                letterSpacing: "0.12em", textTransform: "uppercase",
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