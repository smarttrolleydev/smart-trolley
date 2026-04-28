"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CSSProperties } from "react";

export default function Home() {
  const [cartId, setCartId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleConnect = () => {
    if (!cartId.trim()) {
      setError("Please enter Cart ID");
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      router.push(`/purchase?cart=${cartId}`);
    }, 500);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🛒 Smart Trolley</h1>
        <p style={styles.subtitle}>Connect your cart to start shopping</p>

        <input
          value={cartId}
          onChange={(e) => setCartId(e.target.value)}
          placeholder="Enter Cart ID"
          style={styles.input}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleConnect();
          }}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button
          onClick={handleConnect}
          style={styles.button}
          disabled={loading}
        >
          {loading ? "Connecting..." : "Connect Cart"}
        </button>
      </div>
    </div>
  );
}

const styles: { [key: string]: CSSProperties } = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "#111827",
    padding: 30,
    borderRadius: 16,
    width: 320,
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  },
  title: {
    color: "white",
    marginBottom: 10,
    fontSize: 24,
  },
  subtitle: {
    color: "#9ca3af",
    fontSize: 14,
    marginBottom: 20,
  },
  input: {
    width: "100%",
    padding: 12,
    borderRadius: 10,
    border: "none",
    marginBottom: 10,
    background: "#1f2937",
    color: "white",
    outline: "none",
    fontSize: 14,
  },
  error: {
    color: "#ef4444",
    fontSize: 12,
    marginBottom: 10,
  },
  button: {
    width: "100%",
    padding: 12,
    background: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: 15,
  },
};