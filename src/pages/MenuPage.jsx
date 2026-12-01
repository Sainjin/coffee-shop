import { useState } from "react";
import { Link } from "react-router-dom";
import { menuItems } from "../data/menuData";
import MenuItemCard from "../components/MenuItemCard";

export default function MenuPage({ lang, t, onAdd, cartCount, cartTotal }) {
  const [category, setCategory] = useState("all");

  const categories = ["all", "hotCoffee", "icedCoffee", "tea", "bakery"];

  const filtered =
    category === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === category);

  return (
    <div className="page-pad">
      <section className="hero-banner">
        <div className="container">
          <h1>{t.heroTitle}</h1>
          <p>{t.heroSub}</p>
        </div>
      </section>

      <div className="container">
        <div className="category-scroll">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-chip ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {t[cat]}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filtered.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              lang={lang}
              t={t}
              onAdd={onAdd}
            />
          ))}
        </div>
      </div>

      {/* Гар утсан дээр доор хөвж харагдах сагсны товч */}
      {cartCount > 0 && (
        <div className="floating-cart-wrap">
          <Link to="/cart" className="floating-cart">
            <span>
              🛍️ {cartCount} {t.cart}
            </span>
            <strong>{cartTotal.toLocaleString()}₮ →</strong>
          </Link>
        </div>
      )}
    </div>
  );
}