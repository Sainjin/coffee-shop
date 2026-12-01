import { Link, useLocation } from "react-router-dom";

export default function Navbar({ lang, setLang, t, cartCount, newOrdersCount }) {
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          ☕ {t.brand}
        </Link>

        <div className="nav-right">
          <button
            className="lang-btn"
            onClick={() => setLang(lang === "mn" ? "en" : "mn")}
          >
            {lang === "mn" ? "EN" : "MN"}
          </button>

          <Link
            to="/admin"
            className={`nav-pill ${location.pathname === "/admin" ? "active" : ""}`}
          >
            {t.admin}
            {newOrdersCount > 0 && <span className="dot">{newOrdersCount}</span>}
          </Link>

          <Link to="/cart" className="cart-pill">
            🛍️ {cartCount}
          </Link>
        </div>
      </div>
    </header>
  );
}