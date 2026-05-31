import { Link } from "react-router-dom";

const styles = `
/* ════════════════════════════
   ABOUT PAGE — KouClean
════════════════════════════ */

.about-page {
  background: #f8f9fc;
  min-height: 100vh;
  overflow-x: hidden;
}

/* ── INTRO CINÉMATIQUE ── */
.about-intro {
  min-height: 100vh;
  background: var(--marine-deep);
  display: flex;
  align-items: center;
  padding-top: 76px;
  position: relative;
  overflow: hidden;
}

.about-intro-noise {
  position: absolute;
  inset: 0;
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(33,150,243,0.03) 60px, rgba(33,150,243,0.03) 61px),
    repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(33,150,243,0.03) 60px, rgba(33,150,243,0.03) 61px);
  pointer-events: none;
}

.about-intro-line {
  position: absolute;
  left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(33,150,243,0.4), transparent);
  animation: scanline 6s ease-in-out infinite;
}

@keyframes scanline {
  0% { top: 10%; opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { top: 90%; opacity: 0; }
}

.about-intro-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  align-items: stretch;
  position: relative;
  z-index: 2;
  width: 100%;
}

.about-intro-left {
  padding-right: 60px;
  border-right: 1px solid rgba(33,150,243,0.2);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 32px;
}

.about-year-tag {
  font-size: 11px;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: var(--blue);
  font-weight: 600;
}

.about-intro-heading {
  font-family: var(--font-display);
  font-size: clamp(48px, 6vw, 80px);
  font-weight: 700;
  color: var(--white);
  line-height: 1.0;
  letter-spacing: -2px;
}

.about-intro-heading .line-accent {
  display: block;
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(33,150,243,0.6);
}

.about-intro-heading .line-solid {
  display: block;
}

.about-intro-manifesto {
  font-size: 16px;
  color: rgba(255,255,255,0.5);
  line-height: 2;
  border-left: 2px solid var(--blue);
  padding-left: 20px;
  font-style: italic;
}

.about-intro-right {
  padding-left: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 40px;
}

.about-counter-row {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.about-counter-item {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-bottom: 28px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.about-counter-item:last-child { border-bottom: none; }

.aci-num {
  font-family: var(--font-display);
  font-size: 56px;
  font-weight: 700;
  color: var(--white);
  line-height: 1;
  min-width: 110px;
}

.aci-num sup {
  font-size: 24px;
  color: var(--blue);
  vertical-align: super;
}

.aci-info strong {
  display: block;
  font-size: 14px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 4px;
}

.aci-info span {
  font-size: 12px;
  color: rgba(255,255,255,0.4);
  line-height: 1.6;
}

/* ── BENTO GRID SECTION ── */
.about-bento {
  padding: 80px 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: auto;
  gap: 16px;
}

/* Carte 1 — grande, identité */
.bento-card {
  background: var(--white);
  border-radius: 20px;
  border: 1px solid rgba(26,39,68,0.07);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.bento-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 60px rgba(26,39,68,0.1);
}

.bc-identity  { grid-column: span 7; padding: 48px; }
.bc-mission   { grid-column: span 5; padding: 48px; background: linear-gradient(145deg, var(--marine) 0%, #1a2a50 100%); }
.bc-eco       { grid-column: span 4; padding: 40px; }
.bc-team      { grid-column: span 4; padding: 40px; background: var(--marine-deep); }
.bc-quote     { grid-column: span 4; padding: 40px; background: var(--blue); }
.bc-timeline  { grid-column: span 8; padding: 48px; }
.bc-cert      { grid-column: span 4; padding: 40px; background: linear-gradient(145deg, #0d1b38 0%, #1a2a50 100%); }

/* Contenu des cartes */
.bc-tag {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--blue);
  margin-bottom: 16px;
  display: block;
}

.bc-tag-white {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: rgba(255,255,255,0.5);
  margin-bottom: 16px;
  display: block;
}

.bc-title {
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 700;
  color: var(--marine);
  line-height: 1.2;
  margin-bottom: 16px;
}

.bc-title-white {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  color: var(--white);
  line-height: 1.2;
  margin-bottom: 14px;
}

.bc-body {
  font-size: 14px;
  color: var(--gray);
  line-height: 1.8;
}

.bc-body-white {
  font-size: 14px;
  color: rgba(255,255,255,0.6);
  line-height: 1.8;
}

/* Identité card */
.bc-identity-logo {
  width: 72px;
  height: 72px;
  background: var(--blue-pale);
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 34px;
  margin-bottom: 28px;
}

.bc-identity-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 24px;
}

.bc-chip {
  background: var(--blue-pale);
  color: var(--blue);
  font-size: 12px;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid rgba(33,150,243,0.2);
}

/* Mission card */
.bc-mission-icon {
  font-size: 48px;
  margin-bottom: 20px;
  display: block;
  opacity: 0.9;
}

.bc-mission-list {
  list-style: none;
  padding: 0; margin: 16px 0 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bc-mission-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: rgba(255,255,255,0.75);
}

.bc-mission-list li::before {
  content: '';
  width: 6px; height: 6px;
  background: var(--blue);
  border-radius: 50%;
  flex-shrink: 0;
}

/* Eco card */
.bc-eco-bar {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.bc-eco-bar-item label {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--gray);
  margin-bottom: 6px;
  font-weight: 500;
}

.bc-eco-bar-track {
  height: 6px;
  background: #e9ecf3;
  border-radius: 10px;
  overflow: hidden;
}

.bc-eco-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--blue), var(--blue-light));
  border-radius: 10px;
}

/* Team card */
.bc-team-avatars {
  display: flex;
  gap: 8px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.bc-avatar {
  width: 44px; height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  background: rgba(33,150,243,0.15);
  border: 2px solid rgba(33,150,243,0.3);
}

.bc-team-note {
  font-size: 12px;
  color: rgba(255,255,255,0.4);
  margin-top: 16px;
  line-height: 1.6;
}

/* Quote card */
.bc-quote-mark {
  font-size: 80px;
  line-height: 0.6;
  color: rgba(255,255,255,0.2);
  font-family: Georgia, serif;
  margin-bottom: 20px;
  display: block;
}

.bc-quote-text {
  font-size: 15px;
  color: var(--white);
  line-height: 1.8;
  font-style: italic;
  margin-bottom: 16px;
}

.bc-quote-author {
  font-size: 12px;
  color: rgba(255,255,255,0.6);
  font-weight: 600;
  letter-spacing: 1px;
}

/* Timeline card */
.bc-tl-steps {
  display: flex;
  gap: 0;
  margin-top: 28px;
  position: relative;
}

.bc-tl-steps::before {
  content: '';
  position: absolute;
  top: 20px; left: 20px; right: 20px;
  height: 2px;
  background: linear-gradient(90deg, var(--blue), rgba(33,150,243,0.2));
}

.bc-tl-step {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 2;
}

.bc-tl-dot {
  width: 40px; height: 40px;
  background: var(--white);
  border: 2px solid var(--blue);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: var(--blue);
}

.bc-tl-year {
  font-size: 13px;
  font-weight: 700;
  color: var(--marine);
  text-align: center;
}

.bc-tl-event {
  font-size: 11px;
  color: var(--gray);
  text-align: center;
  line-height: 1.5;
  max-width: 80px;
}

/* Cert card */
.bc-cert-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 24px;
}

.bc-cert-item {
  background: rgba(33,150,243,0.1);
  border: 1px solid rgba(33,150,243,0.2);
  border-radius: 12px;
  padding: 16px 12px;
  text-align: center;
}

.bc-cert-item span:first-child {
  display: block;
  font-size: 24px;
  margin-bottom: 6px;
}

.bc-cert-item span:last-child {
  font-size: 11px;
  color: rgba(255,255,255,0.6);
  font-weight: 500;
}

/* ── VALEURS HORIZONTALES ── */
.about-values {
  background: var(--marine-deep);
  padding: 80px 0;
  overflow: hidden;
  position: relative;
}

.about-values::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    repeating-linear-gradient(90deg, transparent, transparent 200px, rgba(33,150,243,0.03) 200px, rgba(33,150,243,0.03) 201px);
}

.about-values-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px;
}

.about-values-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 48px;
  gap: 24px;
}

.about-values-header h2 {
  font-family: var(--font-display);
  font-size: clamp(28px, 3vw, 42px);
  font-weight: 700;
  color: var(--white);
  line-height: 1.2;
}

.about-values-header h2 em {
  color: var(--blue-light);
  font-style: italic;
}

.about-values-header p {
  font-size: 14px;
  color: rgba(255,255,255,0.4);
  max-width: 280px;
  text-align: right;
  line-height: 1.7;
}

.about-values-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: rgba(33,150,243,0.12);
  border-radius: 16px;
  overflow: hidden;
}

.about-value-cell {
  background: var(--marine-deep);
  padding: 40px 28px;
  transition: background 0.3s;
  cursor: default;
}

.about-value-cell:hover {
  background: rgba(33,150,243,0.08);
}

.avc-num {
  font-family: var(--font-display);
  font-size: 48px;
  font-weight: 700;
  color: rgba(33,150,243,0.2);
  line-height: 1;
  margin-bottom: 20px;
}

.avc-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 10px;
  font-family: var(--font-display);
}

.avc-desc {
  font-size: 13px;
  color: rgba(255,255,255,0.45);
  line-height: 1.75;
}

/* ── CTA FINAL CINÉMATIQUE ── */
.about-final-cta {
  padding: 120px 40px;
  background: #f8f9fc;
  text-align: center;
  position: relative;
}

.about-final-cta-inner {
  max-width: 640px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}

.about-final-eyebrow {
  font-size: 11px;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: var(--blue);
  font-weight: 700;
  margin-bottom: 24px;
}

.about-final-cta h2 {
  font-family: var(--font-display);
  font-size: clamp(32px, 4vw, 52px);
  font-weight: 700;
  color: var(--marine);
  line-height: 1.1;
  margin-bottom: 20px;
  letter-spacing: -1px;
}

.about-final-cta h2 em {
  color: var(--blue);
  font-style: italic;
}

.about-final-cta p {
  font-size: 16px;
  color: var(--gray);
  line-height: 1.8;
  margin-bottom: 40px;
}

.about-cta-btns {
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
}

/* ── RESPONSIVE ── */
@media (max-width: 1024px) {
  .about-intro-inner { grid-template-columns: 1fr; gap: 48px; }
  .about-intro-left { border-right: none; padding-right: 0; border-bottom: 1px solid rgba(33,150,243,0.2); padding-bottom: 48px; }
  .about-intro-right { padding-left: 0; }
  .bc-identity  { grid-column: span 12; }
  .bc-mission   { grid-column: span 12; }
  .bc-eco       { grid-column: span 6; }
  .bc-team      { grid-column: span 6; }
  .bc-quote     { grid-column: span 12; }
  .bc-timeline  { grid-column: span 12; }
  .bc-cert      { grid-column: span 12; }
  .about-values-row { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 640px) {
  .about-bento { padding: 40px 20px; }
  .bento-grid { gap: 12px; }
  .bc-eco, .bc-team { grid-column: span 12; }
  .about-values-inner { padding: 0 20px; }
  .about-values-header { flex-direction: column; align-items: flex-start; }
  .about-values-header p { text-align: left; max-width: 100%; }
  .about-values-row { grid-template-columns: 1fr; }
  .about-intro-inner { padding: 60px 20px; }
  .bc-tl-steps { flex-direction: column; gap: 16px; }
  .bc-tl-steps::before { display: none; }
  .about-final-cta { padding: 80px 20px; }
}
`;

const values = [
  { num: "01", title: "Excellence sans compromis", desc: "Chaque intervention est traitée comme si c'était la première. Nos standards ne baissent jamais." },
  { num: "02", title: "Respect des personnes", desc: "Clients, collaborateurs, environnement. Nous traitons chaque élément avec le même soin." },
  { num: "03", title: "Transparence totale", desc: "Devis clairs, engagements tenus, communication directe. Aucune mauvaise surprise." },
  { num: "04", title: "Amélioration continue", desc: "Formations régulières, nouveaux équipements, retours clients intégrés. On ne s'arrête jamais." },
];

const tlSteps = [
  { year: "2023", event: "Créaion" },
  { year: "2024", event: "Éco-label" },
  { year: "2025", event: "150 clients" },
  { year: "2026", event: "Résidentiel" },
];

const ecoBars = [
  { label: "Produits biodégradables", pct: 92 },
  { label: "Déchets recyclés", pct: 78 },
  { label: "Réduction empreinte CO₂", pct: 65 },
];

export default function About() {
  return (
    <>
      <style>{styles}</style>
      <div className="about-page">

        {/* ═══ INTRO CINÉMATIQUE ═══ */}
        <section className="about-intro">
          <div className="about-intro-noise" />
          <div className="about-intro-line" />
          <div className="about-intro-inner">
            <div className="about-intro-left">
              <div className="about-year-tag">— Fondée en 2010 —</div>
              <h1 className="about-intro-heading">
                <span className="line-accent">Propreté</span>
                <span className="line-solid">Passion.</span>
                <span className="line-accent">Confiance.</span>
              </h1>
              <p className="about-intro-manifesto">
                Nous ne nettoyons pas des locaux.<br />
                Nous prenons soin des espaces où les gens<br />
                vivent, travaillent et se retrouvent.
              </p>
            </div>
            <div className="about-intro-right">
              <div className="about-counter-row">
                {[
                  ["150", "+", "Clients actifs", "Entreprises et particuliers nous font confiance chaque jour"],
                  ["98",  "%", "Taux de satisfaction", "Mesuré sur +200 avis clients vérifiés"],
                  ["3",  "+", "Années d'expérience", "Une décennie et demie d'excellence opérationnelle"],
                  ["7j",  "/7","Disponibilité", "Interventions planifiées selon vos contraintes"],
                ].map(([n, s, title, sub]) => (
                  <div className="about-counter-item" key={title}>
                    <div className="aci-num">{n}<sup>{s}</sup></div>
                    <div className="aci-info">
                      <strong>{title}</strong>
                      <span>{sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ BENTO GRID ═══ */}
        <section className="about-bento">
          <div className="bento-grid">

            {/* Identité */}
            <div className="bento-card bc-identity">
              <div className="bc-identity-logo">🧹</div>
              <span className="bc-tag">Notre identité</span>
              <div className="bc-title">KouClean, bien plus qu'une entreprise de nettoyage</div>
              <p className="bc-body">
                Fondée par des professionnels du secteur, KouClean a grandi avec une conviction : la qualité d'un espace reflète le respect qu'on lui porte. Nous sommes une équipe de 15 collaborateurs passionnés, formés aux dernières techniques, engagés dans une démarche éco-responsable et guidés par une seule ambition — votre satisfaction totale.
              </p>
              <div className="bc-identity-chips">
                {["RC Pro assurée","15 collaborateurs","Certifiée","Paris & IDF","Éco-label","7j/7"].map(c => (
                  <span className="bc-chip" key={c}>{c}</span>
                ))}
              </div>
            </div>

            {/* Mission */}
            <div className="bento-card bc-mission">
              <span className="bc-mission-icon">🎯</span>
              <span className="bc-tag-white">Notre mission</span>
              <div className="bc-title-white">Rendre chaque espace impeccable, systématiquement.</div>
              <ul className="bc-mission-list">
                {["Protocoles sur mesure par secteur","Contrôle qualité après chaque passage","Responsable de secteur dédié","Intervention rapide sous 24h","Matériel professionnel homologué"].map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Éco */}
            <div className="bento-card bc-eco">
              <span className="bc-tag">Éco-responsabilité</span>
              <div className="bc-title" style={{fontSize:"20px"}}>🌿 Notre impact environnemental</div>
              <p className="bc-body">Produits certifiés, dosages optimisés, démarche ISO 14001 en cours.</p>
              <div className="bc-eco-bar">
                {ecoBars.map(b => (
                  <div key={b.label}>
                    <label><span>{b.label}</span><span>{b.pct}%</span></label>
                    <div className="bc-eco-bar-track">
                      <div className="bc-eco-bar-fill" style={{width:`${b.pct}%`}} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Team */}
            <div className="bento-card bc-team">
              <span className="bc-tag-white">Notre équipe</span>
              <div className="bc-title-white" style={{fontSize:"20px"}}>👥 Des humains avant tout</div>
              <p className="bc-body-white">Sélectionnés avec soin, formés en continu, engagés pour votre satisfaction.</p>
              <div className="bc-team-avatars">
                {["👩","👨","👩🏽","👨🏻","👩🏾","👨🏼","👩🏻","👨🏽"].map((e, i) => (
                  <div className="bc-avatar" key={i}>{e}</div>
                ))}
              </div>
              <p className="bc-team-note">15 collaborateurs • Formation mensuelle • Présents depuis +3 ans en moyenne</p>
            </div>

            {/* Citation */}
            <div className="bento-card bc-quote">
              <span className="bc-quote-mark">"</span>
              <p className="bc-quote-text">La propreté n'est pas un service parmi d'autres. C'est la première impression, le premier respect que l'on témoigne à ceux qui entrent dans un espace.</p>
              <span className="bc-quote-author">— Fondateur, KouClean</span>
            </div>

            {/* Timeline */}
            <div className="bento-card bc-timeline">
              <span className="bc-tag">Notre histoire</span>
              <div className="bc-title">3 ans de progression constante</div>
              <div className="bc-tl-steps">
                {tlSteps.map((s, i) => (
                  <div className="bc-tl-step" key={i}>
                    <div className="bc-tl-dot">{i + 1}</div>
                    <div className="bc-tl-year">{s.year}</div>
                    <div className="bc-tl-event">{s.event}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="bento-card bc-cert">
              <span className="bc-tag-white">Garanties</span>
              <div className="bc-title-white" style={{fontSize:"20px"}}>Ce qui nous engage</div>
              <div className="bc-cert-grid">
                {[["🛡️","RC Pro"],["✅","Certifié"],["🌱","Éco-label"],["⚡","Réactif 24h"]].map(([ico, lab]) => (
                  <div className="bc-cert-item" key={lab}>
                    <span>{ico}</span>
                    <span>{lab}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* ═══ VALEURS ═══ */}
        <section className="about-values">
          <div className="about-values-inner">
            <div className="about-values-header">
              <h2>Ce qui nous<br />guide <em>chaque jour</em></h2>
              <p>Quatre valeurs non négociables qui définissent notre façon de travailler.</p>
            </div>
            <div className="about-values-row">
              {values.map((v) => (
                <div className="about-value-cell" key={v.num}>
                  <div className="avc-num">{v.num}</div>
                  <div className="avc-title">{v.title}</div>
                  <p className="avc-desc">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ CTA FINAL ═══ */}
        <section className="about-final-cta">
          <div className="about-final-cta-inner">
            <div className="about-final-eyebrow">— Passons à l'action —</div>
            <h2>Prêt à vivre<br />l'expérience <em>KouClean</em> ?</h2>
            <p>Un devis personnalisé, gratuit, sous 24h. Aucun engagement. Juste une promesse : vous ne serez pas déçu.</p>
            <div className="about-cta-btns">
              <Link to="/devis" className="btn-blue">📋 Demander un devis gratuit</Link>
              <Link to="/contact" className="btn-outline">Nous contacter →</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}