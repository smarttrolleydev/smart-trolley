"use client";

import { Suspense } from "react";
import PurchaseContent from "./PurchaseContent";

export default function Page() {
  return (
    <Suspense
      fallback={
        <div style={styles.loader}>
          <p>Loading cart...</p>
        </div>
      }
    >
      <PurchaseContent />
    </Suspense>
  );
}

const styles = {
  loader: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    background: "#0b0f19",
    fontSize: "18px",
  },
};