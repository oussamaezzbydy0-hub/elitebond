"use client";
import { useState } from "react";
import { useLang } from "@/lib/LanguageContext";

const t = {
  fr: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "Devis Gratuit",
    title: "Obtenez votre Design 3D ",
    titleEm: "Gratuit en 24h",
    sub: "Pas d engagement. Pas d acompte. Juste votre projet visualise en 3D.",
    fields: {
      name: "Prenom & Nom",
      city: "Ville",
      type: "Type de batiment",
      surface: "Superficie estimee (m2)",
      phone: "Telephone / WhatsApp",
      message: "Description de votre projet",
      typePlaceholder: "Commerce / Immeuble / Villa / Autre",
      phonePlaceholder: "+212 6XX XXX XXX",
      messagePlaceholder: "Decrivez votre facade, vos couleurs preferees, votre budget approximatif...",
    },
    cta: "Envoyer ma demande sur WhatsApp",
    ctaHint: "Vous serez redirige vers WhatsApp avec votre message pre-rempli",
    orText: "OU",
    waTitle: "Envoyez directement sur WhatsApp",
    waDesc: "Prenez une photo de votre facade, envoyez sur WhatsApp, design 3D recu en 24h",
    waCta: "Ecrire sur WhatsApp maintenant",
    badges: [
      { icon: "🔒", text: "Informations confidentielles" },
      { icon: "📅", text: "Reponse sous 24h garantie" },
      { icon: "🚫", text: "Aucun engagement requis" },
    ],
    objections: [
      { q: "Trop cher ?", a: "Nous adaptons la solution a votre budget. Demandez d abord, discutons ensuite." },
      { q: "Delais trop longs ?", a: "Planning ecrit remis avant demarrage. Delais respectes ou signales a l avance." },
      { q: "Qualite incertaine ?", a: "Visitez notre atelier sur RDV. Voyez nos materiaux avant de decider." },
    ],
  },
  en: {
    dir: "ltr" as const, font: "'Montserrat', sans-serif",
    eyebrow: "Free Quote",
    title: "Get Your Free 3D Design ",
    titleEm: "in 24h",
    sub: "No commitment. No deposit. Just your project visualized in 3D.",
    fields: {
      name: "Full Name",
      city: "City",
      type: "Building type",
      surface: "Estimated area (m2)",
      phone: "Phone / WhatsApp",
      message: "Project description",
      typePlaceholder: "Shop / Building / Villa / Other",
      phonePlaceholder: "+212 6XX XXX XXX",
      messagePlaceholder: "Describe your facade, preferred colors, approximate budget...",
    },
    cta: "Send my request on WhatsApp",
    ctaHint: "You will be redirected to WhatsApp with your pre-filled message",
    orText: "OR",
    waTitle: "Send directly on WhatsApp",
    waDesc: "Take a photo of your facade, send on WhatsApp, 3D Design received in 24h",
    waCta: "Write on WhatsApp now",
    badges: [
      { icon: "🔒", text: "Confidential information" },
      { icon: "📅", text: "Response within 24h guaranteed" },
      { icon: "🚫", text: "No commitment required" },
    ],
    objections: [
      { q: "Too expensive?", a: "We adapt the solution to your budget. Ask first, discuss later." },
      { q: "Delays too long?", a: "Written schedule provided before start. Deadlines respected or communicated in advance." },
      { q: "Quality uncertain?", a: "Visit our workshop by appointment. See our materials before deciding." },
    ],
  },
  ar: {
    dir: "rtl" as const, font: "'Montserrat', sans-serif",
    eyebrow: "عرض سعر مجاني",
    title: "احصل على تصميمك ثلاثي الأبعاد ",
    titleEm: "مجاناً في 24 ساعة",
    sub: "بدون التزام. بدون دفعة مقدمة. فقط مشروعك مجسداً في 3D.",
    fields: {
      name: "الاسم الكامل",
      city: "المدينة",
      type: "نوع المبنى",
      surface: "المساحة التقريبية (م2)",
      phone: "الهاتف / واتساب",
      message: "وصف مشروعك",
      typePlaceholder: "محل / عمارة / فيلا / أخرى",
      phonePlaceholder: "+212 6XX XXX XXX",
      messagePlaceholder: "صف واجهتك، الألوان المفضلة، الميزانية التقريبية...",
    },
    cta: "إرسال طلبي عبر واتساب",
    ctaHint: "سيتم توجيهك إلى واتساب مع رسالتك المعبأة مسبقاً",
    orText: "أو",
    waTitle: "أرسل مباشرة على واتساب",
    waDesc: "التقط صورة لواجهتك، أرسل على واتساب، تصميم 3D في 24 ساعة",
    waCta: "اكتب على واتساب الآن",
    badges: [
      { icon: "🔒", text: "معلوماتك سرية" },
      { icon: "📅", text: "رد مضمون خلال 24 ساعة" },
      { icon: "🚫", text: "لا يلزم أي التزام" },
    ],
    objections: [
      { q: "السعر مرتفع؟", a: "نكيّف الحل حسب ميزانيتك. اسأل أولاً، نتحدث لاحقاً." },
      { q: "الآجال طويلة؟", a: "جدول زمني مكتوب قبل البداية. الآجال محترمة أو يُبلَّغ بها مسبقاً." },
      { q: "الجودة غير مضمونة؟", a: "زر ورشتنا بموعد. شاهد موادنا قبل القرار." },
    ],
  },
};

export default function QuoteForm() {
  const { lang } = useLang();
  const l = t[lang];
  const isRTL = l.dir === "rtl";

  const [form, setForm] = useState({
    name: "", city: "", type: "", surface: "", phone: "", message: "",
  });
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const msg = encodeURIComponent(
      "Bonjour EliteBond\n\n" +
      "Demande de Design 3D Gratuit\n\n" +
      "Nom: " + form.name + "\n" +
      "Ville: " + form.city + "\n" +
      "Type: " + form.type + "\n" +
      "Surface: " + form.surface + " m2\n" +
      "Tel: " + form.phone + "\n\n" +
      "Description:\n" + form.message
    );
    window.open("https://wa.me/212687157634?text=" + msg, "_blank");
  };

  const inputStyle = (name: string) => ({
    width: "100%",
    padding: "0.85rem 1rem",
    background: focused === name ? "rgba(201,168,76,0.05)" : "#0a0a0f",
    border: focused === name ? "1px solid rgba(201,168,76,0.4)" : "1px solid rgba(201,168,76,0.1)",
    color: "#F5F3EE",
    fontFamily: l.font,
    fontSize: "14px",
    outline: "none",
    transition: "all 0.3s ease",
    boxSizing: "border-box" as const,
    direction: l.dir,
  });

  const labelStyle = {
    display: "block",
    fontFamily: l.font,
    fontSize: "13px",
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
    color: "#6a6a6a",
    marginBottom: "0.5rem",
    textAlign: isRTL ? "right" as const : "left" as const,
  };

  return (
    <>
      <style>{`
        .submit-btn {
          transition: all 0.3s ease;
          animation: pulse 2.5s infinite;
        }
        .submit-btn:hover {
          background: #d4aa4a !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(201,168,76,0.4) !important;
        }
        .wa-btn { transition: all 0.3s ease; }
        .wa-btn:hover {
          background: #1aad5a !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(37,211,102,0.3);
        }
        .objection-card { transition: all 0.3s ease; }
        .objection-card:hover {
          border-color: rgba(201,168,76,0.3) !important;
          background: #0f0f14 !important;
        }
        input::placeholder, textarea::placeholder { color: #3a3a4a !important; }
        @media (max-width: 900px) {
          .form-grid { grid-template-columns: 1fr !important; }
          .objections-grid { grid-template-columns: 1fr !important; }
          section[id="quote"] { padding: 5rem 1.5rem !important; }
        }
      `}</style>

      <section
        id="quote"
        dir={l.dir}
        style={{
          background: "#04040A",
          padding: "7rem 4rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)",
        }} />

        <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative", zIndex: 1 }}>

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

          <div style={{
            background: "#080810",
            border: "1px solid rgba(201,168,76,0.15)",
            padding: "2.5rem",
            marginBottom: "2rem",
          }}>
            <div className="form-grid" style={{
              display: "grid", gridTemplateColumns: "1fr 1fr",
              gap: "1.2rem", marginBottom: "1.2rem",
            }}>
              <div>
                <label style={labelStyle}>{l.fields.name}</label>
                <input name="name" value={form.name} onChange={handleChange}
                  onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
                  style={inputStyle("name")} placeholder="Mohammed Alami" />
              </div>
              <div>
                <label style={labelStyle}>{l.fields.city}</label>
                <input name="city" value={form.city} onChange={handleChange}
                  onFocus={() => setFocused("city")} onBlur={() => setFocused(null)}
                  style={inputStyle("city")} placeholder="Casablanca, Agadir..." />
              </div>
              <div>
                <label style={labelStyle}>{l.fields.type}</label>
                <input name="type" value={form.type} onChange={handleChange}
                  onFocus={() => setFocused("type")} onBlur={() => setFocused(null)}
                  style={inputStyle("type")} placeholder={l.fields.typePlaceholder} />
              </div>
              <div>
                <label style={labelStyle}>{l.fields.surface}</label>
                <input name="surface" value={form.surface} onChange={handleChange}
                  onFocus={() => setFocused("surface")} onBlur={() => setFocused(null)}
                  style={inputStyle("surface")} placeholder="50, 100, 200..." />
              </div>
            </div>

            <div style={{ marginBottom: "1.2rem" }}>
              <label style={labelStyle}>{l.fields.phone}</label>
              <input name="phone" value={form.phone} onChange={handleChange}
                onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
                style={inputStyle("phone")} placeholder={l.fields.phonePlaceholder} />
            </div>

            <div style={{ marginBottom: "2rem" }}>
              <label style={labelStyle}>{l.fields.message}</label>
              <textarea name="message" value={form.message} onChange={handleChange}
                onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
                rows={4} style={{ ...inputStyle("message"), resize: "vertical" }}
                placeholder={l.fields.messagePlaceholder} />
            </div>

            <button onClick={handleSubmit} className="submit-btn" style={{
              width: "100%", padding: "1.1rem",
              background: "#C9A84C", color: "#04040A",
              fontFamily: l.font, fontSize: "13px", fontWeight: 700,
              letterSpacing: "0.12em", textTransform: "uppercase",
              border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem",
            }}>
              {l.cta}
            </button>

            <p style={{
              fontFamily: l.font, fontSize: "12px",
              color: "#3a3a4a", textAlign: "center", marginTop: "0.8rem",
            }}>
              {l.ctaHint}
            </p>
          </div>

          <div style={{
            display: "flex", gap: "1.5rem", flexWrap: "wrap",
            justifyContent: "center", marginBottom: "3rem",
          }}>
            {l.badges.map((b, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: "0.5rem",
                flexDirection: isRTL ? "row-reverse" : "row",
              }}>
                <span style={{ fontSize: "0.9rem" }}>{b.icon}</span>
                <span style={{ fontFamily: l.font, fontSize: "13px", color: "#5a5a6a" }}>{b.text}</span>
              </div>
            ))}
          </div>

          <div style={{
            display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem",
          }}>
            <div style={{ flex: 1, height: "1px", background: "rgba(201,168,76,0.1)" }} />
            <span style={{ fontFamily: l.font, fontSize: "13px", color: "#3a3a4a" }}>{l.orText}</span>
            <div style={{ flex: 1, height: "1px", background: "rgba(201,168,76,0.1)" }} />
          </div>

          <div style={{
            background: "rgba(37,211,102,0.04)",
            border: "1px solid rgba(37,211,102,0.15)",
            padding: "2rem", textAlign: "center", marginBottom: "3.5rem",
          }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.8rem" }}>💬</div>
            <h3 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.3rem", fontWeight: 300,
              color: "#F5F3EE", marginBottom: "0.6rem",
            }}>
              {l.waTitle}
            </h3>
            <p style={{
              fontFamily: l.font, fontSize: "14px",
              color: "#6a6a6a", marginBottom: "1.5rem", lineHeight: 1.7,
            }}>
              {l.waDesc}
            </p>
            <a
              href="https://wa.me/212687157634?text=Bonjour%20EliteBond%2C%20je%20vous%20envoie%20une%20photo%20de%20ma%20facade%20pour%20un%20design%203D%20gratuit."
              target="_blank"
              rel="noopener noreferrer"
              className="wa-btn"
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.6rem",
                padding: "0.9rem 2rem",
                background: "#25D366", color: "#fff",
                fontFamily: l.font, fontSize: "13px", fontWeight: 700,
                letterSpacing: "0.08em", textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              {l.waCta}
            </a>
          </div>

          <div className="objections-grid" style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem",
          }}>
            {l.objections.map((obj, i) => (
              <div key={i} className="objection-card" style={{
                background: "#080810",
                border: "1px solid rgba(201,168,76,0.08)",
                padding: "1.5rem",
              }}>
                <div style={{
                  fontFamily: l.font, fontSize: "13px", fontWeight: 700,
                  color: "#C9A84C", marginBottom: "0.6rem",
                  textAlign: isRTL ? "right" : "left",
                }}>
                  {obj.q}
                </div>
                <div style={{
                  fontFamily: l.font, fontSize: "13px", lineHeight: 1.7,
                  color: "#7a7a8a", textAlign: isRTL ? "right" : "left",
                }}>
                  {obj.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

