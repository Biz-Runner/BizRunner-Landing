import Reveal from "./Reveal.jsx";
import "./Stats.css";

const STATS = [
  { value: "1", suffix: " inbox", label: "All social messages in one place" },
  { value: "0", suffix: " copy-paste", label: "Orders built from conversation" },
  { value: "24/7", suffix: "", label: "Automated customer responses" },
  { value: "100%", suffix: "", label: "Visibility from chat to delivery" },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <ul className="stats__grid">
          {STATS.map((s, i) => (
            <li key={s.label}>
              <Reveal delay={i * 100} direction="scale" className="stats__reveal">
                <div className="stats__item">
                  <p className="stats__value">
                    {s.value}
                    <span>{s.suffix}</span>
                  </p>
                  <p className="stats__label">{s.label}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
