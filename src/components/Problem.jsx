import Reveal from "./Reveal.jsx";
import "./Problem.css";

const PAINS = [
  {
    title: "Orders lost in DMs",
    desc: "Customers message on Facebook and Instagram — orders get buried in threads.",
  },
  {
    title: "Manual copy-paste",
    desc: "Staff re-type addresses, products, and phone numbers into sheets or courier forms.",
  },
  {
    title: "No single view",
    desc: "Chat, orders, and delivery live in different tools with no connected workflow.",
  },
];

export default function Problem() {
  return (
    <section className="problem section">
      <div className="container">
        <Reveal className="problem__inner card-elevated" direction="scale">
          <div className="problem__intro">
            <p className="section-label">The challenge</p>
            <h2 className="section-title">Social selling breaks when operations don&apos;t keep up</h2>
            <p className="section-desc">
              Growing businesses sell where customers already are — but managing every conversation
              and order by hand does not scale.
            </p>
          </div>
          <ul className="problem__list">
            {PAINS.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 100} className="problem__item-reveal">
                  <article className="problem__item">
                    <span className="problem__icon" aria-hidden="true">!</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
