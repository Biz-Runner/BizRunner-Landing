import { useState } from "react";
import "./WishlistForm.css";

const WISHLIST_API = import.meta.env.VITE_WISHLIST_API_URL || "";

const TRUST = ["Free to join", "No credit card", "Early access priority"];

export default function WishlistForm({ id = "wishlist", wide = false, showTrust = true, className = "" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid business email.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      if (WISHLIST_API) {
        const res = await fetch(WISHLIST_API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: trimmed }),
        });
        if (!res.ok) throw new Error("Request failed");
      } else {
        await new Promise((r) => setTimeout(r, 700));
      }
      setStatus("success");
      setMessage("You're on the wishlist. We'll notify you when Biz Runner opens.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div className={`wishlist-form ${wide ? "wishlist-form--wide" : ""} ${className}`}>
      <form id={id} onSubmit={handleSubmit} noValidate>
        <div className="wishlist-form__fields">
          <input
            type="email"
            name="email"
            placeholder="your@business.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            disabled={status === "loading" || status === "success"}
            autoComplete="email"
            aria-label="Business email"
            required
          />
          <button type="submit" className="btn-primary" disabled={status === "loading" || status === "success"}>
            {status === "loading" ? "Joining…" : status === "success" ? "Joined ✓" : "Join wishlist"}
          </button>
        </div>
        {message && (
          <p className={`wishlist-form__message wishlist-form__message--${status}`} role="status">
            {message}
          </p>
        )}
      </form>
      {showTrust && status !== "success" && (
        <div className="wishlist-form__trust">
          {TRUST.map((t) => (
            <span key={t}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
