import Logo from "./Logo.jsx";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand-block">
          <a href="#" className="footer__brand">
            <Logo size="footer" />
          </a>
          <p className="footer__tagline">
            Business automation from social chat to order delivery.
          </p>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          <a href="#solutions">Solutions</a>
          <a href="#platform">Platform</a>
          <a href="#journey">Journey</a>
          <a href="#faq">FAQ</a>
          <a href="#wishlist">Wishlist</a>
        </nav>
        <p className="footer__copy">© {year} Biz Runner · <a href="https://bizrunner.io">bizrunner.io</a></p>
      </div>
    </footer>
  );
}
