import { Link } from "react-router-dom";
import { useForm, ValidationError } from "@formspree/react";

const styles = `
/* ════════════════════════════
   CONTACT PAGE — KouClean
════════════════════════════ */

.contact-page {
  background: #f8f9fc;
  min-height: 100vh;
  overflow-x: hidden;
}

/* ── HEADER SPLIT ── */
.contact-header {
  background: var(--marine-deep);
  padding-top: 76px;
  position: relative;
  overflow: hidden;
}

.contact-header-grid {
  position: absolute;
  inset: 0;
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(33,150,243,0.04) 60px, rgba(33,150,243,0.04) 61px),
    repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(33,150,243,0.04) 60px, rgba(33,150,243,0.04) 61px);
  pointer-events: none;
}

.contact-header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 40px 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: end;
  position: relative;
  z-index: 2;
}

.contact-header-left {
  padding-bottom: 64px;
}

.contact-eyebrow {
  font-size: 11px;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: var(--blue);
  font-weight: 700;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.contact-eyebrow::before {
  content: '';
  display: block;
  width: 32px;
  height: 1px;
  background: var(--blue);
}

.contact-header-left h1 {
  font-family: var(--font-display);
  font-size: clamp(40px, 5vw, 68px);
  font-weight: 700;
  color: var(--white);
  line-height: 1.05;
  letter-spacing: -2px;
  margin-bottom: 24px;
}

.contact-header-left h1 em {
  display: block;
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(33,150,243,0.7);
  font-style: normal;
}

.contact-header-left p {
  font-size: 16px;
  color: rgba(255,255,255,0.5);
  line-height: 1.85;
  max-width: 420px;
}

/* Carte info qui déborde */
.contact-info-card {
  background: var(--white);
  border-radius: 20px 20px 0 0;
  padding: 48px 40px;
  position: relative;
}

.contact-info-card::before {
  content: '';
  position: absolute;
  top: -1px; left: -1px; right: -1px;
  height: 3px;
  background: linear-gradient(90deg, var(--blue), var(--blue-light));
  border-radius: 20px 20px 0 0;
}

.cic-title {
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--blue);
  margin-bottom: 32px;
}

.cic-items {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.cic-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.cic-icon-wrap {
  width: 44px;
  height: 44px;
  background: var(--blue-pale);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.cic-item-text strong {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: var(--marine);
  margin-bottom: 3px;
}

.cic-item-text span {
  font-size: 14px;
  color: var(--gray);
}

.cic-divider {
  height: 1px;
  background: rgba(26,39,68,0.06);
  margin: 8px 0;
}

.cic-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(33,150,243,0.08);
  border: 1px solid rgba(33,150,243,0.2);
  color: var(--blue);
  font-size: 12px;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 40px;
  margin-top: 8px;
}

.cic-badge-dot {
  width: 6px;
  height: 6px;
  background: var(--blue);
  border-radius: 50%;
  animation: pulse-ring 1.8s infinite;
}

/* ── FORM SECTION ── */
.contact-form-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px 100px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: start;
}

/* Continuité carte info */
.contact-info-ext {
  background: var(--white);
  border-radius: 0 0 20px 20px;
  padding: 0 40px 40px;
  border-top: 1px solid rgba(26,39,68,0.06);
}

.contact-map-placeholder {
  background: linear-gradient(135deg, var(--marine) 0%, #1e3a6e 100%);
  border-radius: 14px;
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  margin-bottom: 24px;
}

.contact-map-placeholder::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(33,150,243,0.12) 1px, transparent 1px);
  background-size: 24px 24px;
}

.contact-map-pin {
  position: relative;
  z-index: 2;
  text-align: center;
}

.contact-map-pin span:first-child {
  display: block;
  font-size: 36px;
  margin-bottom: 8px;
}

.contact-map-pin span:last-child {
  font-size: 13px;
  color: rgba(255,255,255,0.7);
  font-weight: 600;
  letter-spacing: 1px;
}

.contact-hours {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.contact-hour-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  padding: 10px 0;
  border-bottom: 1px solid rgba(26,39,68,0.05);
}

.contact-hour-row:last-child { border-bottom: none; }

.contact-hour-row .day {
  color: var(--gray);
  font-weight: 500;
}

.contact-hour-row .time {
  color: var(--marine);
  font-weight: 700;
}

.contact-hour-row .time.open {
  color: #16a34a;
}

/* FORMULAIRE */
.contact-form-wrap {
  padding-top: 40px;
}

.contact-form-title {
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 700;
  color: var(--marine);
  margin-bottom: 8px;
}

.contact-form-sub {
  font-size: 14px;
  color: var(--gray);
  margin-bottom: 36px;
  line-height: 1.6;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cf-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.cf-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cf-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--marine);
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.cf-input {
  padding: 14px 18px;
  border: 1.5px solid rgba(26,39,68,0.12);
  border-radius: 12px;
  background: var(--white);
  color: var(--marine);
  font-size: 14px;
  font-family: var(--font-body);
  outline: none;
  transition: border-color 0.25s, box-shadow 0.25s;
  width: 100%;
  box-sizing: border-box;
}

.cf-input:focus {
  border-color: var(--blue);
  box-shadow: 0 0 0 4px rgba(33,150,243,0.1);
}

.cf-input::placeholder {
  color: rgba(26,39,68,0.3);
}

.cf-textarea {
  padding: 14px 18px;
  border: 1.5px solid rgba(26,39,68,0.12);
  border-radius: 12px;
  background: var(--white);
  color: var(--marine);
  font-size: 14px;
  font-family: var(--font-body);
  outline: none;
  transition: border-color 0.25s, box-shadow 0.25s;
  resize: vertical;
  min-height: 140px;
  width: 100%;
  box-sizing: border-box;
}

.cf-textarea:focus {
  border-color: var(--blue);
  box-shadow: 0 0 0 4px rgba(33,150,243,0.1);
}

.cf-textarea::placeholder {
  color: rgba(26,39,68,0.3);
}

.cf-select {
  padding: 14px 18px;
  border: 1.5px solid rgba(26,39,68,0.12);
  border-radius: 12px;
  background: var(--white);
  color: var(--marine);
  font-size: 14px;
  font-family: var(--font-body);
  outline: none;
  transition: border-color 0.25s;
  width: 100%;
  box-sizing: border-box;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%231a2744' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 16px center;
}

.cf-select:focus { border-color: var(--blue); }

.cf-error {
  font-size: 12px;
  color: #dc2626;
  margin-top: -8px;
}

.cf-submit {
  background: linear-gradient(135deg, var(--blue) 0%, #1565c0 100%);
  color: var(--white);
  border: none;
  padding: 16px 32px;
  border-radius: 12px;
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.25s, box-shadow 0.25s, opacity 0.25s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 8px 24px rgba(33,150,243,0.3);
}

.cf-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 12px 36px rgba(33,150,243,0.4);
}

.cf-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.cf-note {
  text-align: center;
  font-size: 12px;
  color: rgba(26,39,68,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

/* ── SUCCESS ── */
.contact-success {
  min-height: 100vh;
  background: var(--marine-deep);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.contact-success-card {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(33,150,243,0.2);
  border-radius: 24px;
  padding: 64px 48px;
  text-align: center;
  max-width: 520px;
}

.contact-success-icon {
  font-size: 64px;
  margin-bottom: 24px;
  display: block;
}

.contact-success-card h2 {
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 16px;
}

.contact-success-card p {
  font-size: 15px;
  color: rgba(255,255,255,0.55);
  line-height: 1.8;
  margin-bottom: 32px;
}

/* ── RESPONSIVE ── */
@media (max-width: 900px) {
  .contact-header-inner { grid-template-columns: 1fr; gap: 40px; }
  .contact-header-left { padding-bottom: 0; }
  .contact-info-card { border-radius: 20px; }
  .contact-info-ext { border-radius: 0 0 20px 20px; }
  .contact-form-section { grid-template-columns: 1fr; gap: 0; padding: 0 40px 80px; }
}

@media (max-width: 600px) {
  .contact-header-inner { padding: 60px 20px 0; }
  .contact-form-section { padding: 0 20px 60px; }
  .cf-row { grid-template-columns: 1fr; }
  .contact-info-card { padding: 36px 24px; }
  .contact-info-ext { padding: 0 24px 32px; }
}
`;

export default function Contact() {
  const [state, handleSubmit] = useForm("mbdwwjwn");

  if (state.succeeded) {
    return (
      <>
        <style>{styles}</style>
        <div className="contact-success">
          <div className="contact-success-card">
            <span className="contact-success-icon">✅</span>
            <h2>Message bien reçu !</h2>
            <p>Merci pour votre message. Notre équipe vous répondra dans les meilleurs délais, généralement sous 24h.</p>
            <Link to="/" className="btn-blue">← Retour à l'accueil</Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="contact-page">

        {/* ═══ HEADER ═══ */}
        <div className="contact-header">
          <div className="contact-header-grid" />
          <div className="contact-header-inner">

            {/* Gauche — titre */}
            <div className="contact-header-left">
              <div className="contact-eyebrow">Contactez-nous</div>
              <h1>
                Parlons de<br />
                <em>votre projet</em>
                ensemble.
              </h1>
              <p>
                Une question, un devis ou simplement envie d'en savoir plus ? Notre équipe est là pour vous répondre rapidement et sans engagement.
              </p>
            </div>

            {/* Droite — carte info */}
            <div>
              <div className="contact-info-card">
                <div className="cic-title">Nos coordonnées</div>
                <div className="cic-items">
                  {[
                    ["📧", "Email", "contact@kouclean.fr"],
                    ["📞", "Téléphone", "07 51 41 76 10"],
                    ["📍", "Zone d'intervention", "Brest"],
                  ].map(([icon, label, value]) => (
                    <div className="cic-item" key={label}>
                      <div className="cic-icon-wrap">{icon}</div>
                      <div className="cic-item-text">
                        <strong>{label}</strong>
                        <span>{value}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cic-divider" style={{margin:"24px 0 16px"}} />
                <div className="cic-badge">
                  <div className="cic-badge-dot" />
                  Réponse garantie sous 24h
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ═══ FORM + INFO ═══ */}
        <div className="contact-form-section">

          {/* Colonne gauche — extension carte + horaires */}
          <div>
            <div className="contact-info-ext">
              <div className="contact-map-placeholder">
                <div className="contact-map-pin">
                  <span>📍</span>
                  <span>Brest</span>
                </div>
              </div>
              <div className="contact-hours">
                {[
                  ["Lundi – Vendredi", "07h00 – 20h00", true],
                  ["Samedi", "08h00 – 18h00", true],
                  ["Dimanche", "Sur rendez-vous", false],
                  ["Urgences", "7j/7 – 24h/24", true],
                ].map(([day, time, open]) => (
                  <div className="contact-hour-row" key={day}>
                    <span className="day">{day}</span>
                    <span className={`time ${open ? "open" : ""}`}>{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Colonne droite — formulaire */}
          <div className="contact-form-wrap">
            <div className="contact-form-title">Envoyez-nous un message</div>
            <p className="contact-form-sub">Remplissez ce formulaire et nous vous recontactons sous 24h.</p>

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="cf-row">
                <div className="cf-field">
                  <label className="cf-label">Nom complet</label>
                  <input
                    className="cf-input"
                    type="text"
                    name="name"
                    placeholder="Jean Dupont"
                    required
                  />
                </div>
                <div className="cf-field">
                  <label className="cf-label">Email</label>
                  <input
                    className="cf-input"
                    type="email"
                    name="email"
                    placeholder="jean@exemple.fr"
                    required
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="cf-error" />
                </div>
              </div>

              <div className="cf-row">
                <div className="cf-field">
                  <label className="cf-label">Téléphone</label>
                  <input
                    className="cf-input"
                    type="tel"
                    name="phone"
                    placeholder="06 00 00 00 00"
                  />
                </div>
                <div className="cf-field">
                  <label className="cf-label">Type de demande</label>
                  <select className="cf-select" name="type">
                    <option value="">Choisir...</option>
                    <option value="devis">Demande de devis</option>
                    <option value="info">Renseignements</option>
                    <option value="reclamation">Réclamation</option>
                    <option value="partenariat">Partenariat</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
              </div>

              <div className="cf-field">
                <label className="cf-label">Message</label>
                <textarea
                  className="cf-textarea"
                  name="message"
                  placeholder="Décrivez votre besoin en quelques lignes..."
                  required
                />
                <ValidationError prefix="Message" field="message" errors={state.errors} className="cf-error" />
              </div>

              <button type="submit" className="cf-submit" disabled={state.submitting}>
                {state.submitting ? "⏳ Envoi en cours..." : "✉️ Envoyer le message"}
              </button>

              <p className="cf-note">
                🔒 Vos données sont confidentielles et ne seront jamais partagées.
              </p>

            </form>
          </div>
        </div>

      </div>
    </>
  );
}