"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function Purchase() {
  const params = useSearchParams();
  const router = useRouter();
  const cartId = params.get("cart");

  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  const addItem = () => {
    const newItems = [...items, `Product ${items.length + 1}`];
    const newTotal = total + 50;

    setItems(newItems);
    setTotal(newTotal);

    localStorage.setItem("cartItems", JSON.stringify(newItems));
    localStorage.setItem("total", newTotal);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Cart: {cartId}</h2>

      <div style={styles.card}>
        <h3>🧾 Items</h3>

        {items.length === 0 ? (
          <p style={{ color: "#888" }}>No items scanned</p>
        ) : (
          items.map((item, i) => (
            <div key={i} style={styles.item}>
              {item}
            </div>
          ))
        )}

        <h3 style={{ marginTop: 20 }}>Total: ₹{total}</h3>
      </div>

      <button onClick={addItem} style={styles.button1}>
        Simulate Scan
      </button>

      <button onClick={() => router.push("/bill")} style={styles.button2}>
        Proceed to Payment
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: 20,
    background: "#0b0f19",
    minHeight: "100vh",
    color: "white",
  },
  header: {
    marginBottom: 20,
  },
  card: {
    background: "#111827",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  item: {
    padding: 8,
    borderBottom: "1px solid #222",
  },
  button1: {
    width: "100%",
    padding: 12,
    marginBottom: 10,
    background: "#3b82f6",
    border: "none",
    color: "white",
    borderRadius: 10,
  },
  button2: {
    width: "100%",
    padding: 12,
    background: "#22c55e",
    border: "none",
    color: "white",
    borderRadius: 10,
  },
};