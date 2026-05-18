import "./Logo.css";

const HEIGHTS = {
  sm: 28,
  md: 36,
  nav: 44,
  lg: 52,
  footer: 40,
};

export default function Logo({ size = "nav", className = "" }) {
  const h = HEIGHTS[size] || size;

  return (
    <span className={`logo-mark logo-mark--${size} ${className}`}>
      <img
        src="/logo.png"
        alt="Biz Runner"
        height={h}
        className="logo-mark__img"
      />
    </span>
  );
}
