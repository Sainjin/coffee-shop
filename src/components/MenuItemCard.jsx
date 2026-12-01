export default function MenuItemCard({ item, lang, t, onAdd }) {
  return (
    <div className="menu-card">
      <img src={item.image} alt={item.name[lang]} className="menu-img" />
      <div className="menu-body">
        <div className="menu-top">
          <h3>{item.name[lang]}</h3>
          <span className="price">{item.price.toLocaleString()}₮</span>
        </div>
        <p className="desc">{item.desc[lang]}</p>
        <button className="add-btn" onClick={() => onAdd(item)}>
          {t.addToCart}
        </button>
      </div>
    </div>
  );
}