import Reveal from "./Reveal.jsx";
import TabbedSection from "./TabbedSection.jsx";
import "./Faq.css";

const FAQS = [
  {
    q: "Do my customers need to install anything?",
    short: "Customer app install?",
    a: "No. They message your Facebook Page or Instagram account as usual. Biz Runner works behind the scenes on your business side.",
  },
  {
    q: "Can my team still reply manually?",
    short: "Manual team replies?",
    a: "Yes. Agents can take over any conversation, edit orders, and override AI responses whenever needed.",
  },
  {
    q: "What channels are supported?",
    short: "Supported channels",
    a: "Facebook Messenger and Instagram DMs are available at launch. WhatsApp Business and more channels are on the roadmap.",
  },
  {
    q: "How does order capture work?",
    short: "Order capture",
    a: "AI reads customer messages, extracts products, quantities, address, and phone number, then structures them into orders your team can confirm.",
  },
  {
    q: "When will Biz Runner be available?",
    short: "Launch timing",
    a: "We're opening early access through the wishlist. Join below and we'll notify you when your business can onboard.",
  },
];

export default function Faq() {
  const items = FAQS.map((item) => ({
    id: item.q,
    label: item.q,
    shortLabel: item.short,
    panel: (
      <>
        <h3 className="tabbed-panel__title--mobile">{item.q}</h3>
        <p className="faq-panel__text">{item.a}</p>
      </>
    ),
  }));

  return (
    <section className="section faq" id="faq">
      <div className="container faq__layout">
        <Reveal className="faq__intro" direction="right">
          <p className="section-label">FAQ</p>
          <h2 className="section-title">Common questions</h2>
          <p className="section-desc">Quick answers before you join the wishlist.</p>
        </Reveal>

        <Reveal delay={100}>
          <TabbedSection items={items} ariaLabel="FAQ topics" panelId="faq-panel" />
        </Reveal>
      </div>
    </section>
  );
}
