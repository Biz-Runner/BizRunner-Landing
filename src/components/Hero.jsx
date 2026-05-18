import WishlistForm from "./WishlistForm.jsx";
import Logo from "./Logo.jsx";
import "./Hero.css";

const PILLARS = ["Unified inbox", "Orders from chat", "Fulfillment ready"];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <div className="hero__badges hero-enter hero-enter--1">
              <span className="section-label">Business automation platform</span>
              <span className="badge badge--live">Early access</span>
            </div>
            <h1 className="hero__title hero-enter hero-enter--2">
              <span className="gradient-text">Chat</span> to{" "}
              <span className="gradient-text">delivery</span>, one platform
            </h1>
            <p className="hero__lead hero-enter hero-enter--3">
              Automate social sales — messages, orders, and shipping without scattered DMs.
            </p>
            <div className="hero__wishlist hero-enter hero-enter--4" id="wishlist">
              <WishlistForm id="hero-wishlist" />
            </div>
            <ul className="hero__pillars hero-enter hero-enter--5">
              {PILLARS.map((p) => (
                <li key={p}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero__visual hero-enter hero-enter--3" aria-hidden="true">
            <div className="hero__dashboard card-elevated animate-float">
              <div className="hero__dash-header">
                <Logo size="md" />
                <span className="hero__dash-title">
                  <span className="hero__dash-title-full">Biz Runner Command Center</span>
                  <span className="hero__dash-title-short">Command Center</span>
                </span>
                <span className="badge badge--live">Live</span>
              </div>
              <div className="hero__dash-grid">
                <div className="hero__dash-panel">
                  <p className="hero__dash-label">Unified inbox</p>
                  <div className="hero__inbox">
                    <div className="hero__inbox-item hero__inbox-item--fb hero-dash-item hero-dash-item--1">
                      <span>FB</span> New order inquiry — 2 min ago
                    </div>
                    <div className="hero__inbox-item hero__inbox-item--ig hero-dash-item hero-dash-item--2">
                      <span>IG</span> Delivery address requested
                    </div>
                    <div className="hero__inbox-item hero__inbox-item--done hero-dash-item hero-dash-item--3">
                      <span>✓</span> Order #BR-20481 confirmed
                    </div>
                  </div>
                </div>
                <div className="hero__dash-panel hero__dash-panel--chat">
                  <p className="hero__dash-label">AI conversation</p>
                  <div className="hero__chat">
                    <div className="hero__bubble hero__bubble--bot hero-dash-item hero-dash-item--4">
                      Hi! What would you like to order today?
                    </div>
                    <div className="hero__bubble hero__bubble--user hero-dash-item hero-dash-item--5">
                      2 large pizzas + drinks. Gulshan delivery.
                    </div>
                    <div className="hero__bubble hero__bubble--bot hero-dash-item hero-dash-item--6">
                      Got it. Please confirm phone: 017•••••567?
                    </div>
                  </div>
                </div>
                <div className="hero__dash-panel hero__dash-panel--order">
                  <p className="hero__dash-label">Order pipeline</p>
                  <div className="hero__pipeline">
                    <div className="hero__pipe-step hero__pipe-step--active hero-dash-item hero-dash-item--7">
                      <span>1</span> Captured
                    </div>
                    <div className="hero__pipe-step hero__pipe-step--active hero-dash-item hero-dash-item--8">
                      <span>2</span> Confirmed
                    </div>
                    <div className="hero__pipe-step hero-dash-item hero-dash-item--9">
                      <span>3</span> Dispatched
                    </div>
                  </div>
                  <div className="hero__order-card hero-dash-item hero-dash-item--10">
                    <strong>#BR-20481</strong>
                    <span>2× Pizza · Gulshan · Ready to ship</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero__float hero__float--1 card animate-float-delayed">
              <span className="hero__float-icon" aria-hidden="true">📈</span>
              <div>
                <strong>+40%</strong>
                <span>Faster order handling</span>
              </div>
            </div>
            <div className="hero__float hero__float--2 card animate-float">
              <span className="hero__float-icon" aria-hidden="true">⚡</span>
              <div>
                <strong>24/7</strong>
                <span>Automated replies</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
