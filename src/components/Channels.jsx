import Reveal from "./Reveal.jsx";
import "./Channels.css";

const CHANNELS = [
  { name: "Facebook Messenger", status: "Available", color: "#1877f2" },
  { name: "Instagram DMs", status: "Available", color: "#e4405f" },
  { name: "WhatsApp Business", status: "Coming soon", color: "#25d366" },
  { name: "Unified inbox", status: "Available", color: "#1a6fd4" },
  { name: "Courier integration", status: "Available", color: "#0d9f6e" },
  { name: "AI auto-posting", status: "Coming soon", color: "#7c3aed" },
];

export default function Channels() {
  return (
    <section className="section channels">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-label">Integrations</p>
          <h2 className="section-title">Connect where your customers are</h2>
          <p className="section-desc">
            Plug in the channels and tools your business already uses — more integrations shipping with early access.
          </p>
        </Reveal>
        <ul className="channels__grid">
          {CHANNELS.map((ch, i) => (
            <li key={ch.name}>
              <Reveal delay={i * 60}>
            <article className="channels__item card">
              <span className="channels__dot" style={{ background: ch.color }} aria-hidden="true" />
              <span className="channels__name">{ch.name}</span>
              <span className={`channels__status ${ch.status === "Coming soon" ? "channels__status--soon" : ""}`}>
                {ch.status}
              </span>
            </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
