
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { useEffect, useState } from "react";

const stories = [
  "/interventions/bureau3.jpg",
  "/interventions/bureau4.jpeg",
  "/interventions/bureau5.jpeg",
  "/interventions/bureau6.jpg",
];

const styles = `
.interv-hero {
  padding: 140px 40px 60px;
  background: linear-gradient(135deg, var(--marine-deep), var(--marine));
  color: white;
  text-align: center;
}

/* FILTRES */
.filters {
  display: flex;
  justify-content: center;
  gap: 12px;
  padding: 20px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 10px 18px;
  border-radius: 30px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
  font-weight: 600;
  transition: 0.3s;
}

.filter-btn.active {
  background: var(--blue);
  color: white;
  border-color: var(--blue);
}

/* INSTAGRAM GRID */
.grid {
  max-width: 1200px;
  margin: auto;
  padding: 40px;

  column-count: 3;
  column-gap: 12px;
}

.card {
  break-inside: avoid;
  margin-bottom: 12px;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
}

.card img {
  width: 100%;
  height: 260px;
  object-fit: cover;
  transition: 0.4s;
}

.card:hover img {
  transform: scale(1.1);
  filter: brightness(0.8);
}

/* animation scroll */
.fade {
  animation: fadeUp 0.6s ease both;
}
`;

const data = [
  { img: "/interventions/bureau1.jpg", cat: "bureaux" },
  { img: "/interventions/bureau2.jpg", cat: "bureaux" },
  { img: "/interventions/bureau3.jpg", cat: "bureaux" },
  { img: "/interventions/industrie1.jpg", cat: "industrie" },
  { img: "/interventions/industrie2.jpg", cat: "industrie" },
  { img: "/interventions/industrie3.jpg", cat: "industrie" },
  { img: "/interventions/vitre1.jpg", cat: "vitres" },
  { img: "/interventions/vitre2.jpg", cat: "vitres" },
  { img: "/interventions/vitre3.jpg", cat: "vitres" },
];


function StoryCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((prev) => (prev + 1) % stories.length);
    }, 3000);

    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      maxWidth: "900px",
      margin: "40px auto",
      borderRadius: "16px",
      overflow: "hidden"
    }}>
      <img
        src={stories[index]}
        alt=""
        style={{
          width: "100%",
          height: "320px",
          objectFit: "cover",
          transition: "0.5s ease"
        }}
      />
    </div>
  );
}




export default function InterventionsPro() {
  const [filter, setFilter] = useState("all");
  const [index, setIndex] = useState(-1);

  const filtered =
    filter === "all" ? data : data.filter((d) => d.cat === filter);

  return (
    <>
      <style>{styles}</style>

      {/* HERO */}
      

      <section className="interv-hero">
  <h1>Nos interventions professionnelles</h1>
  <p>Découvrez nos réalisations terrain</p>
</section>

<StoryCarousel />

      {/* FILTRES */}
      <div className="filters">
        {["all", "bureaux", "industrie", "vitres"].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* GRID INSTAGRAM STYLE */}
      <section className="grid">
        {filtered.map((item, i) => (
          <div
            key={i}
            className="card fade"
            onClick={() => setIndex(i)}
          >
            <img src={item.img} alt="" />
          </div>
        ))}
      </section>

      {/* LIGHTBOX */}
      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={filtered.map((i) => ({ src: i.img }))}
      />
    </>
  );
}