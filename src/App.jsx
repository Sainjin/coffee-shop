import { useState, useEffect } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { translations } from "./data/translations";
import Navbar from "./components/Navbar";
import MenuPage from "./pages/MenuPage";
import CartPage from "./pages/CartPage";
import AdminPage from "./pages/AdminPage";
import "./App.css";

export default function App() {
  const [lang, setLang] = useState("mn");
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("coffee_orders");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("coffee_orders", JSON.stringify(orders));
  }, [orders]);

  const t = translations[lang];

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === item.id);
      if (found) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handlePlaceOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      status: "new",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
  };

  const handleUpdateStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const handleClearReady = () => {
    setOrders((prev) => prev.filter((o) => o.status !== "ready"));
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const newOrdersCount = orders.filter((o) => o.status === "new").length;

  return (
    <HashRouter>
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        cartCount={cartCount}
        newOrdersCount={newOrdersCount}
      />
      <Routes>
        <Route
          path="/"
          element={
            <MenuPage
              lang={lang}
              t={t}
              onAdd={handleAddToCart}
              cartCount={cartCount}
              cartTotal={cartTotal}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              lang={lang}
              t={t}
              cart={cart}
              onUpdateQty={handleUpdateQty}
              onPlaceOrder={handlePlaceOrder}
            />
          }
        />
        <Route
          path="/admin"
          element={
            <AdminPage
              lang={lang}
              t={t}
              orders={orders}
              onUpdateStatus={handleUpdateStatus}
              onClearReady={handleClearReady}
            />
          }
        />
      </Routes>
    </HashRouter>
  );
}