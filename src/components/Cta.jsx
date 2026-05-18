import WishlistForm from "./WishlistForm.jsx";
import Reveal from "./Reveal.jsx";
import "./Cta.css";

export default function Cta() {
  return (
    <section className="section cta">
      <div className="container">
        <Reveal className="cta__box card-elevated" direction="scale">
          <div className="cta__content">
            <p className="section-label">Early access</p>
            <h2 className="cta__title">Ready to run your business on autopilot?</h2>
            <p className="cta__desc">
              Join the Biz Runner wishlist. Be among the first businesses to connect social chat,
              orders, and delivery in one platform.
            </p>
          </div>
          <WishlistForm id="footer-wishlist" wide showTrust={false} />
        </Reveal>
      </div>
    </section>
  );
}
