import Reveal from "./Reveal.jsx";
import "./Journey.css";

const FLOW = [
  {
    phase: "Customer reaches out",
    detail: "Message on Facebook, Instagram, or WhatsApp lands in your Biz Runner inbox instantly.",
    icon: "💬",
  },
  {
    phase: "AI understands & responds",
    detail: "Bot answers questions, asks for missing info, and keeps the conversation moving toward a sale.",
    icon: "🤖",
  },
  {
    phase: "Order structured",
    detail: "Products, quantity, address, and phone are extracted into a clean order your team can trust.",
    icon: "📋",
  },
  {
    phase: "Team confirms",
    detail: "Operators review, edit if needed, and approve — full control without manual data entry.",
    icon: "✓",
  },
  {
    phase: "Shipped & tracked",
    detail: "Order goes to courier or internal delivery. Customer stays informed through the journey.",
    icon: "🚚",
  },
];

export default function Journey() {
  return (
    <section className="section journey" id="journey">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-label">Customer journey</p>
          <h2 className="section-title">From first message to fulfilled order</h2>
          <p className="section-desc">
            See how Biz Runner connects every step so nothing falls through the cracks.
          </p>
        </Reveal>

        <ol className="journey__flow">
          {FLOW.map((item, i) => (
            <li key={item.phase} className="journey__step">
              <Reveal delay={i * 120} direction="left">
                <span className="journey__marker" aria-hidden="true">
                  {item.icon}
                </span>
                <div className="journey__content card">
                  <span className="journey__num">Step {i + 1}</span>
                  <h3>{item.phase}</h3>
                  <p>{item.detail}</p>
                </div>
              </Reveal>
              {i < FLOW.length - 1 && <span className="journey__connector" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
