import Reveal from "./Reveal.jsx";
import TabbedSection from "./TabbedSection.jsx";
import "./Platform.css";

const CAPABILITIES = [
  {
    title: "Unified social inbox",
    desc: "Facebook Messenger, Instagram DMs, and more in one operating layer. No tab switching.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    title: "AI-powered chatbot",
    desc: "Instant replies, product guidance, and smart escalation when a human should take over.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
  },
  {
    title: "Order automation",
    desc: "Turn conversational orders into structured records with items, qty, address, and contact.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    title: "Courier & delivery",
    desc: "Route confirmed orders to shipping partners. Customers get updates without extra work.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 5v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Team collaboration",
    desc: "Agents can jump in, override AI, and manage high-volume periods from the same workspace.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Business analytics",
    desc: "See message volume, conversion from chat to order, and fulfillment status at a glance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
];

export default function Platform() {
  const items = CAPABILITIES.map((c) => ({
    id: c.title,
    label: c.title,
    tabIcon: c.icon,
    panel: (
      <div className="platform-panel">
        <span className="platform-panel__icon">{c.icon}</span>
        <div className="platform-panel__body">
          <h3 className="tabbed-panel__title--mobile">{c.title}</h3>
          <h3 className="platform-panel__title">{c.title}</h3>
          <p className="platform-panel__desc">{c.desc}</p>
        </div>
      </div>
    ),
  }));

  return (
    <section className="section platform" id="platform">
      <div className="container platform__layout">
        <Reveal className="section-header">
          <p className="section-label">Platform</p>
          <h2 className="section-title">Built for real business operations</h2>
          <p className="section-desc">
            Not just a chat widget — a complete automation layer for sales, support, and delivery teams.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <TabbedSection
            items={items}
            ariaLabel="Platform capabilities"
            panelId="platform-panel"
            shellClassName="tabbed-shell--tall"
          />
        </Reveal>
      </div>
    </section>
  );
}
