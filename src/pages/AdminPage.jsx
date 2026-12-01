export default function AdminPage({
  lang,
  t,
  orders,
  onUpdateStatus,
  onClearReady
}) {
  const statusLabels = {
    new: t.statusNew,
    preparing: t.statusPreparing,
    ready: t.statusReady
  };

  return (
    <div className="container page-pad">
      <div className="admin-header">
        <h1 className="page-title">{t.adminTitle}</h1>
        {orders.some((o) => o.status === "ready") && (
          <button onClick={onClearReady} className="clear-btn">
            {t.clearCompleted}
          </button>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="center-box">
          <p className="muted">{t.noOrders}</p>
        </div>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order.id} className={`order-card status-${order.status}`}>
              <div className="order-card-top">
                <div>
                  <strong>#{order.id.toString().slice(-4)}</strong> ·{" "}
                  <span>{order.customerName}</span>
                  <div className="table-badge">📍 {order.tableOrPhone}</div>
                </div>
                <span className="order-time">{order.time}</span>
              </div>

              <ul className="order-items-list">
                {order.items.map((item) => (
                  <li key={item.id}>
                    <span>
                      {item.quantity}x {item.name[lang]}
                    </span>
                    <span>{(item.price * item.quantity).toLocaleString()}₮</span>
                  </li>
                ))}
              </ul>

              {order.note && <p className="order-note">📝 {order.note}</p>}

              <div className="order-card-bottom">
                <strong>{order.total.toLocaleString()}₮</strong>
                <div className="status-actions">
                  {["new", "preparing", "ready"].map((st) => (
                    <button
                      key={st}
                      onClick={() => onUpdateStatus(order.id, st)}
                      className={`status-btn ${order.status === st ? "active" : ""}`}
                    >
                      {statusLabels[st]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}