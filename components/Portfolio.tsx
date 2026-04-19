"use client";
import { useState } from "react";
import { useLang } from "@/lib/LanguageContext";

const t = {
  fr: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "Nos Realisations",
    title: "Avant 3D ",
    titleEm: "Apres",
    sub: "Cliquez sur les boutons pour voir chaque phase",
    labels: { before: "Avant", design: "Design 3D", after: "Apres" },
    cta: "Demarrer mon projet",
    ctaSub: "Votre batiment peut etre notre prochain projet phare",
    projects: [
      { title: "Projet 1", location: "Casablanca", type: "Alucobond + Signage" },
      { title: "Projet 2", location: "Rabat", type: "Facade Complete" },
      { title: "Projet 4", location: "Tanger", type: "Signage & Bardage" },
      { title: "Projet 5", location: "Marrakech", type: "Cladding Premium" },
      { title: "Projet 6", location: "Agadir", type: "Facade & Signage" },
      { title: "Projet 7", location: "Fes", type: "Bardage Alucobond" },
      { title: "Projet 8", location: "Casablanca", type: "Signage Premium" },
    ],
  },
  en: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "Our Work",
    title: "Before 3D ",
    titleEm: "After",
    sub: "Click the buttons to view each phase",
    labels: { before: "Before", design: "3D Design", after: "After" },
    cta: "Start my project",
    ctaSub: "Your building could be our next featured project",
    projects: [
      { title: "Project 1", location: "Casablanca", type: "Alucobond + Signage" },
      { title: "Project 2", location: "Rabat", type: "Full Facade" },
      { title: "Project 4", location: "Tanger", type: "Signage & Cladding" },
      { title: "Project 5", location: "Marrakech", type: "Premium Cladding" },
      { title: "Project 6", location: "Agadir", type: "Facade & Signage" },
      { title: "Project 7", location: "Fes", type: "Alucobond Cladding" },
      { title: "Project 8", location: "Casablanca", type: "Premium Signage" },
    ],
  },
  ar: {
    dir: "rtl" as const, font: "'Montserrat', sans-serif",
    eyebrow: "أعمالنا",
    title: "قبل 3D ",
    titleEm: "بعد",
    sub: "اضغط على الأزرار لمشاهدة كل مرحلة",
    labels: { before: "قبل", design: "تصميم 3D", after: "بعد" },
    cta: "ابدأ مشروعي",
    ctaSub: "مبناكم قد يكون مشروعنا القادم المميز",
    projects: [
      { title: "مشروع 1", location: "الدار البيضاء", type: "ألوكوبوند + لافتات" },
      { title: "مشروع 2", location: "الرباط", type: "واجهة كاملة" },
      { title: "مشروع 4", location: "طنجة", type: "لافتات وبردة" },
      { title: "مشروع 5", location: "مراكش", type: "كلادينج فاخر" },
      { title: "مشروع 6", location: "أكادير", type: "واجهة ولافتات" },
      { title: "مشروع 7", location: "فاس", type: "بردة ألوكوبوند" },
      { title: "مشروع 8", location: "الدار البيضاء", type: "لافتات فاخرة" },
    ],
  },
};

const imgs: Record<number, { before?: string; design?: string; after?: string }> = {
  0: { before: "/projects/project1-before.jpg", design: "/projects/project1-3d.jpg", after: "/projects/project1-after.jpg" },
  1: { before: "/projects/project2-before.jpg", design: "/projects/project2-3d.jpg", after: "/projects/project2-after.jpg" },
  2: { before: "/projects/project4-before.jpg", after: "/projects/project4-after.jpg" },
  3: { design: "/projects/project5-3d.jpg", after: "/projects/project5-after.jpg" },
  4: { before: "/projects/project6-before.jpg", after: "/projects/project6-after.jpg" },
  5: { before: "/projects/project7-before.jpg", after: "/projects/project7-after.jpg" },
  6: { design: "/projects/project8-3d.jpg", after: "/projects/project8-after.jpg" },
};

type Phase = "before" | "design" | "after";

function ProjectCard({ project, images, labels, font, isRTL, index }: {
  project: { title: string; location: string; type: string };
  images: { before?: string; design?: string; after?: string };
  labels: { before: string; design: string; after: string };
  font: string; isRTL: boolean; index: number;
}) {
  const phases: Phase[] = [];
  if (images.before) phases.push("before");
  if (images.design) phases.push("design");
  if (images.after) phases.push("after");

  const [active, setActive] = useState<Phase>(phases[0] || "after");
  const [hovered, setHovered] = useState(false);

  const lbl: Record<Phase, string> = { before: labels.before, design: labels.design, after: labels.after };
  const clr: Record<Phase, string> = { before: "#B8B5AF", design: "#C9A84C", after: "#4CAF50" };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#111114",
        border: hovered ? "1px solid rgba(201,168,76,0.35)" : "1px solid rgba(201,168,76,0.12)",
        overflow: "hidden",
        transition: "all 0.35s ease",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 40px rgba(0,0,0,0.5)" : "none",
        animation: "fadeUp 0.5s ease both",
        animationDelay: `${index * 0.1}s`,
      }}
    >
      <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", background: "#0A0A0A" }}>
        {images[active] ? (
          <img
            src={images[active]}
            alt={project.title}
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              transition: "transform 0.5s ease",
              transform: hovered ? "scale(1.04)" : "scale(1)",
            }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#3a3a3a", fontSize: "14px" }}>Image</span>
          </div>
        )}

        <div style={{
          position: "absolute", top: "1rem",
          left: isRTL ? "auto" : "1rem", right: isRTL ? "1rem" : "auto",
          fontFamily: font, fontSize: "12px",
          letterSpacing: "0.15em", textTransform: "uppercase",
          padding: "0.3rem 0.8rem",
          background: "rgba(10,10,10,0.88)",
          color: clr[active],
          border: "1px solid rgba(201,168,76,0.2)",
        }}>
          {lbl[active]}
        </div>

        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "50%",
          background: "linear-gradient(to top, rgba(8,8,12,0.95), transparent)",
        }} />

        <div style={{
          position: "absolute", bottom: "1rem",
          left: isRTL ? "auto" : "1rem", right: isRTL ? "1rem" : "auto",
          zIndex: 2,
        }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.2rem", fontWeight: 300, color: "#F5F3EE",
          }}>
            {project.title}
          </div>
          <div style={{
            fontFamily: font, fontSize: "12px",
            color: "#C9A84C", marginTop: "0.2rem",
          }}>
            {project.type} - {project.location}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
        {phases.map((phase, i) => (
          <button
            key={phase}
            onClick={() => setActive(phase)}
            style={{
              flex: 1, padding: "0.75rem 0.5rem",
              fontFamily: font,
              fontSize: "12px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              background: active === phase ? "rgba(201,168,76,0.08)" : "transparent",
              color: active === phase ? clr[phase] : "#4a4a4a",
              border: "none",
              borderRight: i < phases.length - 1 ? "1px solid rgba(201,168,76,0.1)" : "none",
              cursor: "pointer",
              transition: "all 0.25s ease",
              fontWeight: active === phase ? 600 : 300,
            }}
          >
            {lbl[phase]}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const { lang } = useLang();
  const locale = t[lang];
  const isRTL = locale.dir === "rtl";
  const WA = "https://wa.me/212687157634?text=Bonjour%20EliteBond%2C%20je%20souhaite%20demarrer%20mon%20projet%20facade.";

  return (
    <>
      <style>{`
        .portfolio-cta {
          transition: all 0.3s ease;
        }
        .portfolio-cta:hover {
          background: #d4aa4a !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(201,168,76,0.3);
        }
        @media (max-width: 900px) {
          .portfolio-grid { grid-template-columns: 1fr 1fr !important; }
          section[id="portfolio"] { padding: 5rem 1.5rem !important; }
        }
        @media (max-width: 600px) {
          .portfolio-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <section
        id="portfolio"
        dir={locale.dir}
        style={{
          background: "#0A0A0A",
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
              fontFamily: locale.font, fontSize: "13px",
              letterSpacing: "0.35em", textTransform: "uppercase", color: "#C9A84C",
            }}>
              {locale.eyebrow}
            </span>
          </div>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2rem, 3.5vw, 3rem)",
            fontWeight: 300, color: "#F5F3EE",
            marginBottom: "0.8rem",
            textAlign: isRTL ? "right" : "left",
          }}>
            {locale.title}
            <em style={{ fontStyle: "italic", color: "#C9A84C" }}>{locale.titleEm}</em>
          </h2>

          <p style={{
            fontFamily: locale.font, fontSize: "14px",
            color: "#6a6a6a", marginBottom: "3rem",
            textAlign: isRTL ? "right" : "left",
          }}>
            {locale.sub}
          </p>

          <div
            className="portfolio-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1.5rem",
              marginBottom: "4rem",
            }}
          >
            {locale.projects.map((project, i) => (
              <ProjectCard
                key={i}
                index={i}
                project={project}
                images={imgs[i] || {}}
                labels={locale.labels}
                font={locale.font}
                isRTL={isRTL}
              />
            ))}
          </div>

          <div style={{
            textAlign: "center",
            padding: "3rem 2rem",
            border: "1px solid rgba(201,168,76,0.12)",
            background: "rgba(201,168,76,0.02)",
          }}>
            <p style={{
              fontFamily: locale.font, fontSize: "13px",
              letterSpacing: "0.15em", textTransform: "uppercase",
              color: "#6a6a6a", marginBottom: "1.5rem",
            }}>
              {locale.ctaSub}
            </p>

            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-cta"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.6rem",
                padding: "1rem 2.5rem",
                background: "#C9A84C", color: "#04040A",
                fontFamily: locale.font,
                fontSize: "13px", fontWeight: 700,
                letterSpacing: "0.12em", textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              {locale.cta}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

