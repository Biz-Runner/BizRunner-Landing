import Reveal from "./Reveal.jsx";
import "./BusinessTypes.css";

const TYPES = [
  {
    title: "Food & restaurants",
    desc: "Take orders from social DMs, confirm delivery zones, and push to kitchen or courier.",
  },
  {
    title: "Retail & e-commerce",
    desc: "Sell products where customers already message you — without building a separate store flow.",
  },
  {
    title: "Services & bookings",
    desc: "Capture service requests, schedules, and customer details from conversational inquiries.",
  },
  {
    title: "F-commerce sellers",
    desc: "High-volume Facebook and Instagram sellers who need order ops without a full dev team.",
  },
];

export default function BusinessTypes() {
  return (
    <section className="section business-types">
      <div className="container">
        <div className="business-types__layout">
          <Reveal className="section-header section-header--left" direction="right">
            <p className="section-label">Who it&apos;s for</p>
            <h2 className="section-title">Made for businesses that sell on social</h2>
            <p className="section-desc">
              Whether you run a single shop or a growing brand, Biz Runner adapts to how your customers
              already find and buy from you.
            </p>
          </Reveal>
          <ul className="business-types__grid">
            {TYPES.map((t, i) => (
              <li key={t.title}>
                <Reveal delay={i * 80}>
                  <article className="business-types__card card card-hover">
                    <h3>{t.title}</h3>
                    <p>{t.desc}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
