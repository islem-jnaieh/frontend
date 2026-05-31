import { Link } from "react-router-dom";
import { useState } from "react";

const styles = `
/* ══════════════════════════════════════
   CLIENTS PAGE — KouClean
   Palette identique à Services
══════════════════════════════════════ */

@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Inter:wght@400;500;600;700&display=swap');

:root {
  --marine-deep: #0d1f3c;
  --marine: #1a2744;
  --blue: #2196f3;
  --blue-light: #90caf9;
  --white: #ffffff;
  --off-white: #f4f6fb;
  --gray: #64748b;
  --font-display: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
  --radius-lg: 16px;
  --shadow-sm: 0 2px 12px rgba(26,39,68,0.07);
  --shadow-md: 0 8px 32px rgba(26,39,68,0.14);
  --transition: all 0.3s ease;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

/* ── HERO ── */
.cli-hero {
  background: linear-gradient(135deg, var(--marine-deep) 0%, var(--marine) 60%, #1e3a6e 100%);
  padding: 140px 40px 80px;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.cli-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(33,150,243,0.07) 1px, transparent 1px);
  background-size: 34px 34px;
}
.cli-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 680px;
  margin: 0 auto;
  animation: fadeUp 0.6s ease both;
}
.cli-hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(33,150,243,0.15);
  border: 1px solid rgba(33,150,243,0.3);
  color: var(--blue-light);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  padding: 7px 18px;
  border-radius: 40px;
  margin-bottom: 24px;
}
.cli-hero h1 {
  font-family: var(--font-display);
  font-size: clamp(40px, 5vw, 64px);
  font-weight: 700;
  color: var(--white);
  line-height: 1.1;
  margin-bottom: 20px;
}
.cli-hero p {
  font-size: 17px;
  color: rgba(255,255,255,0.6);
  line-height: 1.8;
}

/* ── SECTION DIVIDER ── */
.section-divider {
  width: 48px; height: 4px;
  background: var(--blue);
  border-radius: 2px;
  margin-bottom: 14px;
}

/* ── STATS BAND ── */
.cli-stats {
  background: var(--white);
  padding: 60px 40px;
  border-bottom: 1px solid rgba(26,39,68,0.06);
}
.cli-stats-inner {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.cli-stat-card {
  background: var(--off-white);
  border-radius: var(--radius-lg);
  padding: 32px 20px;
  text-align: center;
  border: 1px solid rgba(26,39,68,0.07);
  transition: var(--transition);
  box-shadow: var(--shadow-sm);
}
.cli-stat-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: rgba(33,150,243,0.2);
}
.cli-stat-num {
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 700;
  color: var(--blue);
  line-height: 1;
  margin-bottom: 10px;
}
.cli-stat-label {
  font-size: 14px;
  color: var(--gray);
  font-weight: 500;
}

/* ── TEMOIGNAGES SECTION ── */
.cli-temoignages {
  background: var(--off-white);
  padding: 72px 40px;
}
.cli-section-label {
  max-width: 1100px;
  margin: 0 auto 48px;
}
.cli-section-label h2 {
  font-family: var(--font-display);
  font-size: clamp(26px, 3vw, 38px);
  font-weight: 700;
  color: var(--marine);
  margin-bottom: 8px;
  line-height: 1.2;
}
.cli-section-label h2 em { font-style: italic; color: var(--blue); }
.cli-section-label p { font-size: 15px; color: var(--gray); }

/* Grille avis existants */
.cli-reviews-grid {
  max-width: 1100px;
  margin: 0 auto 56px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.cli-review-card {
  background: var(--white);
  border-radius: var(--radius-lg);
  padding: 28px;
  border: 1px solid rgba(26,39,68,0.07);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: var(--transition);
  animation: fadeUp 0.5s ease both;
}
.cli-review-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: rgba(33,150,243,0.2);
}
.cli-review-stars {
  display: flex;
  gap: 4px;
}
.cli-star { font-size: 18px; }
.cli-star.filled { color: #f59e0b; }
.cli-star.empty  { color: #d1d5db; }
.cli-review-text {
  font-size: 14px;
  color: var(--gray);
  line-height: 1.8;
  flex: 1;
  font-style: italic;
}
.cli-review-text::before { content: '"'; font-size: 24px; color: var(--blue); line-height: 0; vertical-align: -6px; margin-right: 4px; }
.cli-review-text::after  { content: '"'; font-size: 24px; color: var(--blue); line-height: 0; vertical-align: -6px; margin-left: 4px; }
.cli-review-author {
  display: flex;
  align-items: center;
  gap: 12px;
  border-top: 1px solid var(--off-white);
  padding-top: 16px;
}
.cli-avatar {
  width: 40px; height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--marine) 0%, #1e3a6e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 14px;
  font-weight: 700;
  flex-shrink: 0;
}
.cli-author-name { font-size: 14px; font-weight: 600; color: var(--marine); }
.cli-author-city { font-size: 12px; color: var(--gray); }
.cli-review-tag {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  background: rgba(33,150,243,0.1);
  color: var(--blue);
  padding: 3px 10px;
  border-radius: 20px;
  margin-left: auto;
}

/* ── FORMULAIRE AVIS ── */
.cli-form-wrap {
  max-width: 1100px;
  margin: 0 auto;
}
.cli-form-box {
  background: var(--white);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(26,39,68,0.07);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}
.cli-form-header {
  background: linear-gradient(135deg, var(--marine) 0%, #1e3a6e 100%);
  padding: 32px 40px;
  position: relative;
  overflow: hidden;
}
.cli-form-header::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(33,150,243,0.12) 1px, transparent 1px);
  background-size: 28px 28px;
}
.cli-form-header-inner { position: relative; z-index: 2; }
.cli-form-header h3 {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: white;
  margin-bottom: 6px;
}
.cli-form-header p { font-size: 14px; color: rgba(255,255,255,0.6); }
.cli-form-body { padding: 40px; }

.cli-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}
.cli-form-group { display: flex; flex-direction: column; gap: 6px; }
.cli-form-group label {
  font-size: 13px;
  font-weight: 600;
  color: var(--marine);
  letter-spacing: 0.3px;
}
.cli-form-input {
  padding: 12px 16px;
  border: 1px solid rgba(26,39,68,0.15);
  border-radius: 10px;
  font-size: 14px;
  font-family: var(--font-body);
  color: var(--marine);
  background: var(--off-white);
  transition: var(--transition);
  outline: none;
}
.cli-form-input:focus {
  border-color: var(--blue);
  background: white;
  box-shadow: 0 0 0 3px rgba(33,150,243,0.10);
}
.cli-form-textarea {
  padding: 12px 16px;
  border: 1px solid rgba(26,39,68,0.15);
  border-radius: 10px;
  font-size: 14px;
  font-family: var(--font-body);
  color: var(--marine);
  background: var(--off-white);
  transition: var(--transition);
  outline: none;
  resize: vertical;
  min-height: 120px;
  width: 100%;
}
.cli-form-textarea:focus {
  border-color: var(--blue);
  background: white;
  box-shadow: 0 0 0 3px rgba(33,150,243,0.10);
}

/* Star picker */
.cli-star-picker { display: flex; gap: 8px; padding: 4px 0; }
.cli-star-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 28px;
  transition: transform 0.15s;
  padding: 0;
  line-height: 1;
}
.cli-star-btn:hover { transform: scale(1.25); }

.cli-form-submit {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--blue);
  color: white;
  border: none;
  border-radius: 10px;
  padding: 14px 34px;
  font-size: 15px;
  font-weight: 600;
  font-family: var(--font-body);
  cursor: pointer;
  transition: var(--transition);
  margin-top: 8px;
}
.cli-form-submit:hover { background: #1976d2; transform: translateY(-2px); box-shadow: 0 4px 16px rgba(33,150,243,0.3); }
.cli-form-submit:disabled { background: #b0bec5; cursor: not-allowed; transform: none; box-shadow: none; }

.cli-success-msg {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(33,150,243,0.08);
  border: 1px solid rgba(33,150,243,0.2);
  border-radius: 10px;
  padding: 16px 20px;
  font-size: 14px;
  color: var(--marine);
  margin-top: 16px;
  animation: fadeIn 0.4s ease;
}
.cli-success-icon { font-size: 22px; }

/* ── AVANT / APRES ── */
.cli-gallery-section {
  background: var(--white);
  padding: 72px 40px;
}
.cli-gallery-grid {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
.cli-gallery-card {
  border-radius: var(--radius-lg);
  overflow: hidden;
  position: relative;
  border: 1px solid rgba(26,39,68,0.07);
  box-shadow: var(--shadow-sm);
  background: linear-gradient(135deg, #1a2f5e, #0d1f3c);
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
  cursor: pointer;
}
.cli-gallery-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
}
.cli-gallery-card-icon { font-size: 64px; opacity: 0.25; }
.cli-gallery-badge {
  position: absolute;
  top: 14px; left: 14px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 5px 12px;
  border-radius: 6px;
  color: white;
}
.cli-gallery-badge.avant { background: #ef4444; }
.cli-gallery-badge.apres { background: #22c55e; }
.cli-gallery-label {
  position: absolute;
  bottom: 14px; left: 14px;
  font-size: 12px;
  color: rgba(255,255,255,0.7);
}

/* ── CTA BAND ── */
.cli-cta-band {
  background: linear-gradient(135deg, var(--marine) 0%, #1e3a6e 100%);
  padding: 80px 40px;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.cli-cta-band::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(33,150,243,0.1) 1px, transparent 1px);
  background-size: 30px 30px;
}
.cli-cta-inner {
  position: relative;
  z-index: 2;
  max-width: 620px;
  margin: 0 auto;
}
.cli-cta-inner h2 {
  font-family: var(--font-display);
  font-size: clamp(28px, 3.5vw, 44px);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 14px;
  line-height: 1.2;
}
.cli-cta-inner p {
  font-size: 16px;
  color: rgba(255,255,255,0.6);
  margin-bottom: 36px;
  line-height: 1.7;
}
.btn-blue {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--blue);
  color: white;
  font-size: 14px;
  font-weight: 600;
  padding: 14px 32px;
  border-radius: 10px;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: var(--transition);
  margin: 0 8px 8px;
  font-family: var(--font-body);
}
.btn-blue:hover { background: #1976d2; transform: translateY(-2px); }
.btn-outline-white {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: white;
  font-size: 14px;
  font-weight: 600;
  padding: 14px 32px;
  border-radius: 10px;
  text-decoration: none;
  border: 1.5px solid rgba(255,255,255,0.35);
  cursor: pointer;
  transition: var(--transition);
  margin: 0 8px 8px;
  font-family: var(--font-body);
}
.btn-outline-white:hover { border-color: white; background: rgba(255,255,255,0.07); }

/* ── RESPONSIVE ── */
@media (max-width: 960px) {
  .cli-stats-inner { grid-template-columns: repeat(2, 1fr); }
  .cli-reviews-grid { grid-template-columns: 1fr 1fr; }
  .cli-gallery-grid { grid-template-columns: 1fr 1fr; }
  .cli-form-row { grid-template-columns: 1fr; }
  .cli-form-body { padding: 28px 24px; }
  .cli-hero { padding: 120px 20px 60px; }
  .cli-temoignages, .cli-gallery-section, .cli-stats { padding: 56px 20px; }
}
@media (max-width: 600px) {
  .cli-stats-inner { grid-template-columns: 1fr 1fr; }
  .cli-reviews-grid { grid-template-columns: 1fr; }
  .cli-gallery-grid { grid-template-columns: 1fr 1fr; }
}
`;

const initialReviews = [
  {
    name: "Marie L.",
    city: "Paris 15e",
    stars: 5,
    text: "Service impeccable, équipe très professionnelle et discrète. Nos bureaux n'ont jamais été aussi propres !",
    service: "Bureaux",
    initials: "ML",
  },
  {
    name: "Karim B.",
    city: "Boulogne-Billancourt",
    stars: 5,
    text: "Résultat parfait, rapide et efficace. Je recommande vivement pour l'entretien de copropriété.",
    service: "Copropriété",
    initials: "KB",
  },
  {
    name: "Sophie M.",
    city: "Issy-les-Moulineaux",
    stars: 5,
    text: "Canapés comme neufs après leur passage. Techniques professionnelles, produits de qualité, je recommande à 100%.",
    service: "Particuliers",
    initials: "SM",
  },
  {
    name: "Julien R.",
    city: "Levallois-Perret",
    stars: 4,
    text: "Très bon service pour l'entretien de nos locaux commerciaux. Ponctuel et sérieux, contrat renouvelé.",
    service: "Commerces",
    initials: "JR",
  },
  {
    name: "Amira T.",
    city: "Nanterre",
    stars: 5,
    text: "Intervention rapide pour notre location saisonnière. Linge impeccable, état des lieux parfait. Partenaire de confiance.",
    service: "Location courte durée",
    initials: "AT",
  },
  {
    name: "Pierre V.",
    city: "Neuilly-sur-Seine",
    stars: 5,
    text: "Nettoyage des vitres intérieur et extérieur sans la moindre trace. Un travail vraiment soigné.",
    service: "Particuliers",
    initials: "PV",
  },
];


function StarPicker({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="cli-star-picker">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className="cli-star-btn"
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(n)}
          aria-label={`${n} étoile${n > 1 ? "s" : ""}`}
        >
          {n <= (hovered || value) ? "⭐" : "☆"}
        </button>
      ))}
    </div>
  );
}

function StarDisplay({ count }) {
  return (
    <div className="cli-review-stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`cli-star ${n <= count ? "filled" : "empty"}`}>
          {n <= count ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}

const STORAGE_KEY = "kouclean_reviews";

export default function Clients() {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialReviews;
    } catch {
      return initialReviews;
    }
  });
  const [form, setForm] = useState({ name: "", city: "", service: "", stars: 0, text: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const saveReviews = (updated) => {
    setReviews(updated);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)); } catch {}
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim() || form.stars === 0) {
      setError("Veuillez remplir votre nom, votre avis et choisir une note.");
      return;
    }
    setError("");
    const initials = form.name.trim().split(" ").map((w) => w[0].toUpperCase()).slice(0, 2).join("");
    const newReview = {
      name: form.name.trim(),
      city: form.city.trim() || "France",
      stars: form.stars,
      text: form.text.trim(),
      service: form.service || "Client",
      initials,
    };
    saveReviews([newReview, ...reviews]);
    setForm({ name: "", city: "", service: "", stars: 0, text: "" });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <style>{styles}</style>

      {/* ═══ HERO ═══ */}
      <section className="cli-hero">
        <div className="cli-hero-inner">
          <div className="cli-hero-tag">✦ KouClean</div>
          <h1>Nos clients</h1>
          <p>
            Ils nous font confiance pour un nettoyage impeccable et professionnel.<br />
            Découvrez leurs retours et partagez le vôtre.
          </p>
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section className="cli-stats">
        <div className="cli-stats-inner">
          {[
            { num: "200+", label: "Clients satisfaits" },
            { num: "4.9★", label: "Note moyenne" },
            { num: "48h", label: "Délai de devis" },
            { num: "100%", label: "Satisfaction garantie" },
          ].map((s, i) => (
            <div className="cli-stat-card" key={i}>
              <div className="cli-stat-num">{s.num}</div>
              <div className="cli-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ TÉMOIGNAGES ═══ */}
      <section className="cli-temoignages">
        {/* Label */}
        <div className="cli-section-label">
          <div className="section-divider" />
          <h2>Ce que disent nos <em>clients</em></h2>
          <p>{reviews.length} avis — mis à jour en temps réel</p>
        </div>

        {/* Grille avis */}
        <div className="cli-reviews-grid">
          {reviews.map((r, i) => (
            <div className="cli-review-card" key={i} style={{ animationDelay: `${i * 0.08}s` }}>
              <StarDisplay count={r.stars} />
              <p className="cli-review-text">{r.text}</p>
              <div className="cli-review-author">
                <div className="cli-avatar">{r.initials}</div>
                <div>
                  <div className="cli-author-name">{r.name}</div>
                  <div className="cli-author-city">{r.city}</div>
                </div>
                {r.service && <span className="cli-review-tag">{r.service}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Formulaire */}
        <div className="cli-form-wrap">
          <div className="cli-form-box">
            <div className="cli-form-header">
              <div className="cli-form-header-inner">
                <h3>Laissez votre avis</h3>
                <p>Votre retour nous aide à améliorer nos services et guide les futurs clients.</p>
              </div>
            </div>
            <div className="cli-form-body">
              <form onSubmit={handleSubmit} noValidate>
                <div className="cli-form-row">
                  <div className="cli-form-group">
                    <label htmlFor="cli-name">Votre nom *</label>
                    <input
                      id="cli-name"
                      className="cli-form-input"
                      type="text"
                      placeholder="Marie Dupont"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="cli-form-group">
                    <label htmlFor="cli-city">Ville</label>
                    <input
                      id="cli-city"
                      className="cli-form-input"
                      type="text"
                      placeholder="Paris"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                    />
                  </div>
                </div>

                <div className="cli-form-row">
                  <div className="cli-form-group">
                    <label htmlFor="cli-service">Prestation</label>
                    <select
                      id="cli-service"
                      className="cli-form-input"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      style={{ cursor: "pointer" }}
                    >
                      <option value="">Sélectionner…</option>
                      <option>Bureaux</option>
                      <option>Commerces</option>
                      <option>Copropriété</option>
                      <option>Structures médicales</option>
                      <option>Location courte durée</option>
                      <option>Locaux industriels</option>
                      <option>Nettoyage canapés & tapis</option>
                      <option>Intérieurs de voitures</option>
                      <option>Nettoyage vitres</option>
                      <option>Nettoyage terrasses</option>
                    </select>
                  </div>
                  <div className="cli-form-group">
                    <label>Votre note *</label>
                    <StarPicker
                      value={form.stars}
                      onChange={(n) => setForm({ ...form, stars: n })}
                    />
                  </div>
                </div>

                <div className="cli-form-group" style={{ marginBottom: 20 }}>
                  <label htmlFor="cli-text">Votre avis *</label>
                  <textarea
                    id="cli-text"
                    className="cli-form-textarea"
                    placeholder="Partagez votre expérience avec KouClean…"
                    value={form.text}
                    onChange={(e) => setForm({ ...form, text: e.target.value })}
                  />
                </div>

                {error && (
                  <p style={{ color: "#ef4444", fontSize: 13, marginBottom: 12 }}>⚠ {error}</p>
                )}

                <button type="submit" className="cli-form-submit">
                  ✉ Publier mon avis
                </button>

                {submitted && (
                  <div className="cli-success-msg">
                    <span className="cli-success-icon">✅</span>
                    Merci pour votre avis ! Il a été ajouté en tête de liste.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="cli-cta-band">
        <div className="cli-cta-inner">
          <h2>Rejoignez nos clients satisfaits</h2>
          <p>Contactez-nous et obtenez votre devis gratuit et sans engagement sous 48h.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/devis" className="btn-blue">📋 Devis gratuit</Link>
            <Link to="/contact" className="btn-outline-white">📞 Nous contacter</Link>
          </div>
        </div>
      </section>
    </>
  );
}