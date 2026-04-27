return (
  <div style={{
    minHeight: "100vh",
    background: "#0b0f19",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}>
    <div style={{
      background: "#111827",
      padding: 30,
      borderRadius: 16,
      width: 350,
      color: "white"
    }}>
      <h2 style={{ marginBottom: 10 }}>🛒 Cart: {cartId}</h2>

      <h3>Items</h3>
      <div style={{ marginBottom: 15 }}>
        {items.length === 0 ? (
          <p style={{ color: "#9ca3af" }}>No items yet</p>
        ) : (
          items.map((item, index) => (
            <p key={index}>• {item}</p>
          ))
        )}
      </div>

      <h3>Total: ₹{total}</h3>

      <button
        onClick={addItem}
        style={{
          width: "100%",
          padding: 12,
          marginTop: 10,
          borderRadius: 10,
          border: "none",
          background: "#3b82f6",
          color: "white",
          cursor: "pointer"
        }}
      >
        Simulate Scan
      </button>

      <button
        onClick={goToBill}
        style={{
          width: "100%",
          padding: 12,
          marginTop: 10,
          borderRadius: 10,
          border: "none",
          background: "#22c55e",
          color: "white",
          cursor: "pointer"
        }}
      >
        Proceed to Payment
      </button>
    </div>
  </div>
);