"use client";

import { useEffect } from "react";

export default function Receipt() {
  useEffect(() => {
    localStorage.removeItem("cartItems");
    localStorage.removeItem("total");
  }, []);

  return (
    <div style={styles.container}>
      <h1>🎉 Payment Successful</h1>
      <p>Thank you for shopping with Smart Trolley</p>

      <a href="/" style={styles.button}>
        Back to Home
      </a>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "#0b0f19",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
  },
  button: {
    marginTop: 20,
    padding: 12,
    background: "#3b82f6",
    color: "white",
    borderRadius: 10,
    textDecoration: "none",
  },
};