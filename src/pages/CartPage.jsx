import { useState } from "react";
import { Link } from "react-router-dom";

export default function CartPage({
  lang,
  t,
  cart,
  onUpdateQty,
  onPlaceOrder
}) {
  const [customerName, setCustomerName] = useState("");
  const [tableOrPhone, setTableOrPhone] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder({
      customerName,
      tableOrPhone,
      note,
      items: cart,
      total
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container center-box">
        <div className="success-icon">☕✅</div>
        <h2>{t.orderSuccess}</h2>
        <p className="muted">{t.orderSuccessSub}</p>
        <Link to="/" className="primary-btn">
          {t.backToMenu}
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container center-box">
        <h2>{t.emptyCart}</h2>
        <Link to="/" className="primary-btn">
          {t.backToMenu}
        </Link>
      </div>
    );
  }

  return (
    <div className="container page-pad">
      <Link to="/" className="back-btn">
        ← {t.backToMenu}
      </Link>
      <h1 className="page-title">{t.yourCart}</h1>

      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-row">
            <img src={item.image} alt={item.name[lang]} />
            <div className="cart-row-info">
              <h4>{item.name[lang]}</h4>
              <span>{(item.price * item.quantity).toLocaleString()}₮</span>
            </div>
            <div className="qty-box">
              <button onClick={() => onUpdateQty(item.id, -1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => onUpdateQty(item.id, 1)}>+</button>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="order-form">
        <div className="total-line">
          <span>{t.total}:</span>
          <strong>{total.toLocaleString()}₮</strong>
        </div>

        <input
          type="text"
          placeholder={t.customerName}
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder={t.tableOrPhone}
          value={tableOrPhone}
          onChange={(e) => setTableOrPhone(e.target.value)}
          required
        />
        <textarea
          rows="2"
          placeholder={t.note}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button type="submit" className="primary-btn full-btn">
          {t.placeOrder}
        </button>
      </form>
    </div>
  );
}