"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function PurchaseContent() {
  const params = useSearchParams();
  const router = useRouter();
  const cartId = params.get("cart");

  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  const addItem = () => {
    const newItem = "Product " + (items.length + 1);
    setItems([...items, newItem]);
    setTotal(total + 50);
  };

  const goToBill = () => {
    router.push("/bill?total=" + total);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Cart ID: {cartId}</h2>

      <h3>Items:</h3>
      {items.map((item, index) => (
        <p key={index}>{item}</p>
      ))}

      <h3>Total: ₹{total}</h3>

      <button onClick={addItem}>Simulate Scan</button>
      <br /><br />

      <button onClick={goToBill}>Proceed to Payment</button>
    </div>
  );
}