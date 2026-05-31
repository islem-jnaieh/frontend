import { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import axios from "axios";
import { Link } from "react-router-dom";

export default function CalendarPage() {
  const [date, setDate] = useState(new Date());
  const [devis, setDevis] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("http://localhost:8080/devis");
        setDevis(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.log(err);
      }
    };
    load();
  }, []);

  const formatDate = (d) => {
    const raw = d.createdAt || d.date;
    if (!raw) return null;
    return new Date(raw).toDateString();
  };

  const selectedDayEvents = devis.filter((d) => {
    const d1 = new Date(d.createdAt || d.date).toDateString();
    return d1 === date.toDateString();
  });

  return (
    <div style={styles.page}>

      {/* NAV */}
      <div style={styles.nav}>
        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/calendar">Calendrier</Link>
        <Link to="/admin/clients">Clients</Link>
      </div>

      <h1 style={styles.title}>📅 Calendrier des interventions</h1>
      <p style={styles.subtitle}>
        Visualisation des devis par date
      </p>

      <div style={styles.container}>

        {/* CALENDAR */}
        <div style={styles.calendarBox}>
          <Calendar onChange={setDate} value={date} />
        </div>

        {/* EVENTS */}
        <div style={styles.eventsBox}>
          <h3>📌 Interventions du jour</h3>

          {selectedDayEvents.length === 0 ? (
            <p style={{ opacity: 0.6 }}>Aucune intervention</p>
          ) : (
            selectedDayEvents.map((d) => (
              <div key={d.id} style={styles.card}>
                <b>{d.nom}</b>
                <p>{d.service}</p>
                <small>{d.email}</small>
                <p style={{ opacity: 0.7 }}>{d.message}</p>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#080c14",
    color: "white",
    padding: "30px",
    fontFamily: "sans-serif"
  },

  nav: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px"
  },

  title: {
    fontSize: "28px",
    marginBottom: "5px"
  },

  subtitle: {
    opacity: 0.6,
    marginBottom: "20px"
  },

  container: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px"
  },

  calendarBox: {
    background: "#0d1117",
    padding: "20px",
    borderRadius: "12px"
  },

  eventsBox: {
    background: "#0d1117",
    padding: "20px",
    borderRadius: "12px"
  },

  card: {
    background: "rgba(255,255,255,0.05)",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "10px"
  }
};