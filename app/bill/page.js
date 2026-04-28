"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function BillPage() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [locked, setLocked] = useState(false);
  const router = useRouter();

  // 🔹 Fetch final data ONCE (no auto refresh)
  useEffect(() => {
    const fetchFinal = async () => {
      try {
        const res = await fetch(`${window.location.origin}/api/blynk`);

        if (!res.ok) throw new Error("Failed to fetch");

        const text = await res.text();

        // 🔥 SAFE PARSE (prevents JSON crash)
        let data;
        try {
          data = JSON.parse(text);
        } catch {
          console.error("Invalid JSON:", text);
          return;
        }

        const cleanItems = (data.items || []).filter(
          (item) =>
            item &&
            item.trim() !== "" &&
            item.trim() !== "0"
        );

        setItems(cleanItems);
        setTotal(Number(data.total) || 0);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchFinal();
  }, []);

  // 🔓 UNLOCK trolley (V3)
  const handlePayment = async () => {
    if (total === 0) {
      alert("Cart is empty!");
      return;
    }

    const confirmPay = confirm("Confirm payment?");
    if (!confirmPay) return;

    try {
      const res = await fetch(`${window.location.origin}/api/unlock`);

      if (!res.ok) {
        throw new Error("API failed");
      }

      const text = await res.text(); // ✅ avoids JSON error
      console.log("Unlock response:", text);

      setLocked(true);

      setTimeout(() => {
        router.push("/receipt");
      }, 1000);

    } catch (err) {
      console.error("Unlock error:", err);
      alert("Payment failed!");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>🧾 Final Bill</h1>

        <div style={{ marginTop: 20 }}>
          {items.length === 0 ? (
            <p style={{ color: "#9ca3af" }}>No items</p>
          ) : (
            items.map((item, i) => (
              <p key={i}>• {item}</p>
            ))
          )}
        </div>

        <h2 style={{ margin: "20px 0" }}>Total: ₹{total}</h2>

        <button
          onClick={handlePayment}
          style={styles.button}
          disabled={locked}
        >
          {locked ? "Processing..." : "Pay Now"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0b0f19",
    color: "white",
  },
  card: {
    background: "#111827",
    padding: 30,
    borderRadius: 16,
    width: 350,
  },
  button: {
    padding: 12,
    background: "#22c55e",
    border: "none",
    color: "white",
    borderRadius: 10,
    width: "100%",
    marginTop: 10,
    cursor: "pointer",
  },
};