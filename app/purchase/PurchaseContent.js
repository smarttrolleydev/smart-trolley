"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PurchaseContent() {
  const router = useRouter();

  const [cartId] = useState("CART-001");
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // 🔁 Fetch Blynk data safely
  const fetchData = async () => {
    try {
      const res = await fetch("/api/blynk");
      const data = await res.json();

      setItems(data.items || []);
      setTotal(Number(data.total) || 0);
      setLoading(false);

    } catch (err) {
      console.error("Error fetching Blynk:", err);
      setItems([]);
      setTotal(0);
      setLoading(false);
    }
  };

  // 🔄 Auto refresh every 2 seconds
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, []);

  // 💳 Go to payment
  const goToBill = async () => {
    try {
      await fetch("/api/lock");
      router.push("/bill");
    } catch (err) {
      alert("Failed to lock trolley");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>🛒 Cart: {cartId}</h2>

        <h3 style={{ marginTop: 10 }}>Items</h3>

        {loading ? (
          <p style={{ color: "#9ca3af" }}>Loading...</p>
        ) : items.length === 0 ? (
          <p style={{ color: "#9ca3af" }}>No items scanned</p>
        ) : (
          items.map((item, i) => (
            <p key={i} style={styles.item}>
              • {item}
            </p>
          ))
        )}

        <h3 style={{ marginTop: 20 }}>Total: ₹{total}</h3>

        <button onClick={goToBill} style={styles.button}>
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0b0f19",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "#111827",
    padding: 30,
    borderRadius: 16,
    width: 350,
    color: "white",
  },
  item: {
    marginBottom: 5,
  },
  button: {
    width: "100%",
    padding: 12,
    marginTop: 20,
    borderRadius: 10,
    border: "none",
    background: "#22c55e",
    color: "white",
    cursor: "pointer",
  },
};