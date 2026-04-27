"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function BillPage() {
  const [total, setTotal] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const t = localStorage.getItem("total");
    setTotal(Number(t || 0));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>🧾 Final Bill</h1>

        <h2 style={{ margin: "20px 0" }}>₹{total}</h2>

        <button
          onClick={() => {
            if (confirm("Confirm payment?")) {
              router.push("/receipt");
            }
          }}
          style={styles.button}
        >
          Pay Now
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
    textAlign: "center",
  },
  button: {
    padding: 12,
    background: "#22c55e",
    border: "none",
    color: "white",
    borderRadius: 10,
    width: "100%",
  },
};