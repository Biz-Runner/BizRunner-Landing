import Reveal from "./Reveal.jsx";
import TabbedSection from "./TabbedSection.jsx";
import "./Solutions.css";

const SOLUTIONS = [
  {
    step: "01",
    title: "Connect your channels",
    shortLabel: "Connect",
    desc: "Link Facebook Pages, Instagram, and upcoming WhatsApp. Every customer message flows into one business inbox.",
    tags: ["Facebook", "Instagram", "WhatsApp"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Automate conversations",
    shortLabel: "Automate",
    desc: "AI replies to FAQs, qualifies buyers, collects product details, and escalates to your team when needed.",
    tags: ["AI chatbot", "Smart handoff", "24/7 replies"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Capture orders from chat",
    shortLabel: "Orders",
    desc: "Extract items, quantity, delivery address, and phone from messy real conversations — structured and ready.",
    tags: ["Order parsing", "Address capture", "Validation"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    step: "04",
    title: "Fulfill and deliver",
    shortLabel: "Deliver",
    desc: "Push confirmed orders to courier or internal fulfillment. Track status without leaving the platform.",
    tags: ["Courier ready", "Status updates", "One dashboard"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 5v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
];

export default function Solutions() {
  const items = SOLUTIONS.map((s) => ({
    id: s.step,
    label: s.shortLabel,
    tabIcon: s.icon,
    panel: (
      <div className="solutions-panel">
        <span className="solutions-panel__icon">{s.icon}</span>
        <div className="solutions-panel__body">
          <span className="solutions-panel__step">{s.step}</span>
          <h3 className="tabbed-panel__title--mobile">{s.title}</h3>
          <h3 className="solutions-panel__title">{s.title}</h3>
          <p className="solutions-panel__desc">{s.desc}</p>
          <ul className="solutions-panel__tags">
            {s.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    ),
  }));

  return (
    <section className="section solutions" id="solutions">
      <div className="container solutions__layout">
        <Reveal className="section-header">
          <p className="section-label">End-to-end solution</p>
          <h2 className="section-title">Everything your business needs in one runner</h2>
          <p className="section-desc">
            Biz Runner is built for businesses that sell and support customers on social — from first
            hello to package out the door.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <TabbedSection
            items={items}
            ariaLabel="Solution steps"
            panelId="solutions-panel"
          />
        </Reveal>
      </div>
    </section>
  );
}
